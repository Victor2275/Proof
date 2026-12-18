import { describe, it, expect, vi } from 'vitest';
import { repo, MissingRecordError } from './index';
import { DB_NAME, getAll, getOne, openDB, closeDB } from './db';
import { collectPhotoGarbage, PHOTO_GRACE_MS, savePhoto, getPhotoBlob, isPhotoRef } from './photos';
import { saveRecipeDraft } from '../recipeDraft';
import { clearDirty, dirtyRecords } from './outbox';
import { isUlid } from '../ulid';
import type { PublishedRecipe, Recipe } from '../types';
import { makeRecipe, seed } from '../../test/utils';

const draft = (title: string) => {
  const { _id, createdAt, updatedAt, deletedAt, ...rest } = makeRecipe({ title });
  void _id; void createdAt; void updatedAt; void deletedAt;
  return rest;
};

describe('the repository', () => {
  it('mints a ULID and the sync fields for every record it creates', async () => {
    const recipe = await repo.createRecipe(draft('Rye'));
    expect(isUlid(recipe._id)).toBe(true);
    expect(recipe.createdAt).toBe(recipe.updatedAt);
    expect(recipe.deletedAt).toBeNull();
    expect(await repo.getRecipe(recipe._id)).toEqual(recipe);
  });

  it('moves updatedAt on a write, and never lets a patch move the record fields', async () => {
    const recipe = await repo.createRecipe(draft('Rye'));
    await new Promise((r) => setTimeout(r, 5));
    const patch = { title: 'Dark rye', _id: 'hijack', createdAt: '1999-01-01' } as unknown as Partial<Recipe>;
    const updated = await repo.updateRecipe(recipe._id, patch);

    expect(updated.title).toBe('Dark rye');
    expect(updated._id).toBe(recipe._id);
    expect(updated.createdAt).toBe(recipe.createdAt);
    expect(updated.updatedAt > recipe.updatedAt).toBe(true);
  });

  it('deletes as a tombstone: gone from every read, still in the store for sync', async () => {
    const recipe = await repo.createRecipe(draft('Rye'));
    await repo.deleteRecipe(recipe._id);

    expect(await repo.getRecipe(recipe._id)).toBeNull();
    expect(await repo.getRecipes()).toEqual([]);
    const stored = await getOne<Recipe>('recipes', recipe._id);
    expect(stored?.deletedAt).toEqual(expect.any(String));
    expect(stored?.updatedAt).toBe(stored?.deletedAt);
  });

  it('refuses to update a record the device does not have, by name', async () => {
    await expect(repo.updateRecipe('nope', { title: 'x' })).rejects.toBeInstanceOf(MissingRecordError);
    const recipe = await repo.createRecipe(draft('Rye'));
    await repo.deleteRecipe(recipe._id);
    await expect(repo.updateRecipe(recipe._id, { title: 'x' })).rejects.toThrow(/not on this device/);
  });

  it('lists newest first', async () => {
    await seed('recipes', [
      makeRecipe({ _id: 'a', title: 'Old', updatedAt: '2026-01-01T00:00:00.000Z' }),
      makeRecipe({ _id: 'b', title: 'New', updatedAt: '2026-06-01T00:00:00.000Z' }),
    ]);
    expect((await repo.getRecipes()).map((r) => r.title)).toEqual(['New', 'Old']);
  });

  it('keeps a folder record for each folder a recipe is filed in, once', async () => {
    await repo.createRecipe({ ...draft('A'), folder: 'Breads' });
    await repo.createRecipe({ ...draft('B'), folder: 'breads' });
    await repo.createRecipe({ ...draft('C'), folder: 'Uncategorized' });
    expect((await repo.getFolders()).map((f) => f.name)).toEqual(['Breads']);
  });

  it("reads a recipe's bakes by index, newest first, and skips deleted ones", async () => {
    const first = await repo.createBakeLog({ recipeId: 'r1', notes: 'one', date: '2026-08-01T00:00:00.000Z' });
    await repo.createBakeLog({ recipeId: 'r1', notes: 'two', date: '2026-08-02T00:00:00.000Z' });
    await repo.createBakeLog({ recipeId: 'r2', notes: 'other', date: '2026-08-03T00:00:00.000Z' });
    await repo.deleteBakeLog(first._id);

    expect((await repo.getRecipeBakeLogs('r1')).map((l) => l.notes)).toEqual(['two']);
    expect((await repo.getBakeLogs()).map((l) => l.notes)).toEqual(['other', 'two']);
  });

  it('stores bake photographs as blobs and keeps the two image lists in step', async () => {
    const log = await repo.createBakeLog({ recipeId: 'r1', notes: '' }, [
      { file: new Blob(['crumb'], { type: 'image/jpeg' }), label: 'Crumb' },
    ]);
    expect(log.images).toHaveLength(1);
    expect(isPhotoRef(log.images![0].url)).toBe(true);
    expect(log.imageUrls).toEqual([log.images![0].url]);
    expect(await getPhotoBlob(log.images![0].url)).toBeDefined();

    const updated = await repo.updateBakeLog(log._id, { images: [] });
    expect(updated.imageUrls).toEqual([]);
  });

  it('forks a shared recipe into an editable local copy that remembers its source', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('offline'));
    const published: PublishedRecipe = {
      _id: 'p1', slug: 'focaccia', title: 'Focaccia', description: 'Oily.', imageUrls: ['https://cdn.example/f.jpg'],
      servings: null, difficulty: '', prepTime: '20', cookTime: '25', tags: ['bread'], folder: 'Breads',
      ingredients: [{ name: 'Flour', quantity: 500, unit: 'g' }], instructions: ['Mix.'],
      stepIngredients: [{ stepIndex: 0, ingredients: [{ name: 'Flour' }] }],
      authorHandle: 'proof', sourceAttribution: '', publishedAt: '2026-08-01T00:00:00.000Z',
    };
    const copy = await repo.forkPublished(published);

    expect(copy._id).not.toBe('p1');
    expect(copy.forkedFrom).toEqual({ publishedId: 'p1', slug: 'focaccia', authorHandle: 'proof', title: 'Focaccia' });
    expect(copy.servings).toBe(4);
    expect(copy.difficulty).toBeUndefined();
    // Ingredients the author chose by hand for a step come with it.
    expect(copy.stepIngredients).toEqual([{ stepIndex: 0, ingredients: [{ name: 'Flour' }] }]);
    // The host refused, so the web address is kept and loads when it can.
    expect(copy.imageUrls).toEqual(['https://cdn.example/f.jpg']);
  });

  it('adds and removes pantry items, oldest first', async () => {
    const flour = await repo.addPantryItem({ name: '  Flour ' });
    await new Promise((r) => setTimeout(r, 2));
    await repo.addPantryItem({ name: 'Salt' });
    expect((await repo.getPantry()).map((p) => p.name)).toEqual(['Flour', 'Salt']);
    await repo.deletePantryItem(flour._id);
    expect((await repo.getPantry()).map((p) => p.name)).toEqual(['Salt']);
  });
});

describe('the sync outbox', () => {
  it('marks every write for the next sync: create, edit and delete', async () => {
    const marked = async () => (await dirtyRecords()).map((d) => `${d.store}:${d.id}`);
    const note = await repo.createNote({ title: 'Oven', content: 'Runs cold' });
    expect(await marked()).toEqual([`notes:${note._id}`]);
    await clearDirty('notes', [note._id]);
    await repo.updateNote(note._id, { content: 'Runs colder' });
    expect(await marked()).toEqual([`notes:${note._id}`]);
    await clearDirty('notes', [note._id]);
    await repo.deleteNote(note._id);
    expect(await marked()).toEqual([`notes:${note._id}`]);
  });
});

describe('photo garbage collection', () => {
  it('removes photographs no live record uses, after the grace period', async () => {
    const kept = await savePhoto(new Blob(['a'], { type: 'image/webp' }));
    const orphan = await savePhoto(new Blob(['b'], { type: 'image/webp' }));
    const deletedOnly = await savePhoto(new Blob(['c'], { type: 'image/webp' }));
    await seed('recipes', [
      makeRecipe({ _id: 'live', imageUrls: [kept] }),
      makeRecipe({ _id: 'dead', imageUrls: [deletedOnly], deletedAt: '2026-08-01T00:00:00.000Z' }),
    ]);

    // Inside the grace period nothing goes: an unsaved editor may own it.
    expect(await collectPhotoGarbage()).toBe(0);

    const removed = await collectPhotoGarbage(Date.now() + PHOTO_GRACE_MS + 1000);
    expect(removed).toBe(2);
    expect(await getPhotoBlob(kept)).toBeDefined();
    expect(await getPhotoBlob(orphan)).toBeUndefined();
    expect(await getPhotoBlob(deletedOnly)).toBeUndefined();
  });

  it('keeps a photograph only an unsaved draft uses', async () => {
    const photo = await savePhoto(new Blob(['a'], { type: 'image/webp' }));
    saveRecipeDraft('new', { ...makeRecipe({ imageUrls: [photo] }) });
    expect(await collectPhotoGarbage(Date.now() + PHOTO_GRACE_MS + 1000)).toBe(0);
    expect(await getPhotoBlob(photo)).toBeDefined();
  });

  it('keeps the photographs of a record deleted moments ago, so Undo brings it back whole', async () => {
    const photo = await savePhoto(new Blob(['a'], { type: 'image/webp' }));
    const later = Date.now() + PHOTO_GRACE_MS + 1000;
    await seed('recipes', [makeRecipe({ _id: 'just-deleted', imageUrls: [photo], deletedAt: new Date(later - 1000).toISOString() })]);
    expect(await collectPhotoGarbage(later)).toBe(0);
    expect(await getPhotoBlob(photo)).toBeDefined();
  });
});

describe('bakes as the log sheet saves them', () => {
  it('keeps stars, what changed, the note to next time and the step notes', async () => {
    const log = await repo.createBakeLog({
      recipeId: 'r1',
      notes: 'Good.',
      rating: 4,
      changes: 'Lower rack.',
      nextTime: 'Ten minutes longer.',
      stepNotes: [{ stepIndex: 3, text: 'Pale.', at: '2026-10-22T08:00:00.000Z' }],
    });
    expect(await repo.getRecipeBakeLogs('r1')).toEqual([log]);
    expect(log).toMatchObject({ rating: 4, changes: 'Lower rack.', nextTime: 'Ten minutes longer.' });
  });

  it('keeps one personal best per recipe', async () => {
    const first = await repo.createBakeLog({ recipeId: 'r1', notes: '', isPersonalBest: true });
    const second = await repo.createBakeLog({ recipeId: 'r1', notes: '', isPersonalBest: true });
    const other = await repo.createBakeLog({ recipeId: 'r2', notes: '', isPersonalBest: true });
    const best = async () => (await repo.getBakeLogs()).filter((l) => l.isPersonalBest).map((l) => l._id).sort();
    expect(await best()).toEqual([second._id, other._id].sort());
    await repo.updateBakeLog(first._id, { isPersonalBest: true });
    expect(await best()).toEqual([first._id, other._id].sort());
  });
});

describe('the shopping list', () => {
  it('keeps what is added, in order, ticks it and takes it off', async () => {
    const [flour, eggs] = await repo.addShoppingItems([
      { name: 'Flour', quantity: 500, unit: 'g', recipeId: 'r1', recipeTitle: 'Rye' },
      { name: 'Eggs', quantity: 4, unit: '' },
    ]);
    expect((await repo.getShopping()).map((s) => [s.name, s.checked])).toEqual([
      ['Flour', false],
      ['Eggs', false],
    ]);
    await repo.updateShoppingItem(eggs._id, { checked: true });
    await repo.deleteShoppingItems([flour._id]);
    expect((await repo.getShopping()).map((s) => [s.name, s.checked])).toEqual([['Eggs', true]]);
    await repo.restore('shopping', flour._id);
    expect(await repo.getShopping()).toHaveLength(2);
  });
});

describe('undo', () => {
  it('restores a deleted record by clearing its tombstone', async () => {
    const recipe = await repo.createRecipe(draft('Rye'));
    await repo.deleteRecipe(recipe._id);
    await repo.restore('recipes', recipe._id);
    const back = await repo.getRecipe(recipe._id);
    expect(back?.title).toBe('Rye');
    expect(back?.deletedAt).toBeNull();
    // A restore is a write: sync must see it as newer than the delete.
    expect(back!.updatedAt >= recipe.updatedAt).toBe(true);
  });

  it('restores bake logs, pantry items and notes the same way', async () => {
    const log = await repo.createBakeLog({ recipeId: 'r1', notes: 'Good crumb' });
    const item = await repo.addPantryItem({ name: 'Rye flour' });
    const note = await repo.createNote({ title: 'Oven', content: 'Runs hot' });
    await repo.deleteBakeLog(log._id);
    await repo.deletePantryItem(item._id);
    await repo.deleteNote(note._id);
    await repo.restore('bakeLogs', log._id);
    await repo.restore('pantry', item._id);
    await repo.restore('notes', note._id);
    expect((await repo.getRecipeBakeLogs('r1')).map((l) => l._id)).toEqual([log._id]);
    expect((await repo.getPantry()).map((p) => p.name)).toEqual(['Rye flour']);
    expect((await repo.getNotes()).map((n) => n.title)).toEqual(['Oven']);
  });

  it('says so when the record is not on this device at all', async () => {
    await expect(repo.restore('recipes', 'nope')).rejects.toBeInstanceOf(MissingRecordError);
  });
});

describe('upgrading from version 1', () => {
  /** The pre-Phase-1 database: one store of offline bake logs, photos as data URLs. */
  async function createVersionOne(logs: unknown[]) {
    await closeDB();
    await new Promise<void>((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('localBakeLogs', { keyPath: '_id' });
      request.onsuccess = () => {
        const db = request.result;
        const tx = db.transaction('localBakeLogs', 'readwrite');
        for (const log of logs) tx.objectStore('localBakeLogs').put(log);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => reject(tx.error);
      };
      request.onerror = () => reject(request.error);
    });
  }

  it('carries offline bake logs across, turning their data URLs into one stored blob each', async () => {
    const dataUrl = `data:image/jpeg;base64,${btoa('crumb')}`;
    await createVersionOne([
      {
        _id: 'local-1',
        recipeId: { _id: 'r1', title: 'Rye' },
        notes: 'Logged offline',
        date: '2026-07-01T10:00:00.000Z',
        imageUrls: [dataUrl],
        images: [{ url: dataUrl, label: 'Crumb' }],
      },
    ]);

    const db = await openDB();
    expect(Array.from(db.objectStoreNames)).not.toContain('localBakeLogs');

    const [log] = await repo.getRecipeBakeLogs('r1');
    expect(log.notes).toBe('Logged offline');
    expect(log.recipeId).toBe('r1');
    expect(log.createdAt).toBe('2026-07-01T10:00:00.000Z');
    expect(log.deletedAt).toBeNull();
    // imageUrls and images named the same photograph: it is stored once.
    expect(log.imageUrls[0]).toBe(log.images![0].url);
    expect(isPhotoRef(log.imageUrls[0])).toBe(true);
    expect(await getAll('photos')).toHaveLength(1);
  });
});
