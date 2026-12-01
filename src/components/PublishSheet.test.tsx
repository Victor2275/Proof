import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import PublishSheet from './PublishSheet';
import { useState } from 'react';
import RecipeHeader from './RecipeHeader';
import { usePublications } from '../lib/queries';
import { api, ApiError } from '../lib/api';
import { setAccount, type Account } from '../lib/session';
import { creditFromUrl, photosForPublishing, publicationState, publishBody, splitPhotos } from '../lib/publication';
import { pushedMessage, useAutoPublish } from '../lib/autoPublish';
import { repo } from '../lib/repo';
import { ToastProvider } from './ui';
import { savePhoto } from '../lib/repo/photos';
import type { Publication } from '../lib/types';
import { makeRecipe, renderScreen, seed } from '../test/utils';

vi.mock('../lib/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../lib/api')>()),
  api: {
    publishRecipe: vi.fn(),
    unpublishRecipe: vi.fn(),
    getMyPublications: vi.fn(),
  },
}));

const ADA: Account = {
  id: 'u1', email: 'ada@example.com', handle: 'ada', displayName: '', bio: '', emailVerified: true,
  plan: 'free', pro: false, joinedAt: '2026-10-01', planExpiresAt: null,
};

const RYE = makeRecipe({
  _id: 'r1',
  title: 'Dark Rye',
  ingredients: [{ name: 'Rye flour', quantity: 500, unit: 'g' }],
  instructions: ['Mix.', 'Bake.'],
  updatedAt: '2026-10-10T10:00:00.000Z',
});

const publication = (over: Partial<Publication> = {}): Publication => ({
  _id: 'p1', slug: 'dark-rye', title: 'Dark Rye', description: '', imageUrls: [], servings: 2, difficulty: '',
  prepTime: '', cookTime: '', tags: [], folder: '', authorHandle: 'ada', sourceAttribution: '',
  publishedAt: '2026-10-10T10:00:00.000Z', sourceLocalId: 'r1', sourceUpdatedAt: '2026-10-10T10:00:00.000Z',
  moderation: { state: 'approved', reason: '' }, unpublishedAt: null, ...over,
});

afterEach(() => setAccount(null));

describe('where a recipe stands', () => {
  it('reads local, waiting, live, live with edits, and held back', () => {
    expect(publicationState(RYE, undefined)).toBe('local');
    expect(publicationState(RYE, publication({ unpublishedAt: '2026-10-11' }))).toBe('local');
    expect(publicationState(RYE, publication({ moderation: { state: 'pending', reason: '' } }))).toBe('pending');
    expect(publicationState(RYE, publication())).toBe('live');
    expect(publicationState({ updatedAt: '2026-10-12T00:00:00.000Z' }, publication())).toBe('edits');
    expect(publicationState(RYE, publication({ moderation: { state: 'rejected', reason: 'x' } }))).toBe('rejected');
  });

  it('starts a credit from the site the recipe came from', () => {
    expect(creditFromUrl('https://www.someblog.com/rye')).toBe('someblog.com');
    expect(creditFromUrl(undefined)).toBe('');
  });

  it('sends photographs from the device as data, and the recipe as it stands', async () => {
    const ref = await savePhoto(new Blob(['crumb'], { type: 'image/webp' }));
    const body = await publishBody(
      { ...RYE, imageUrls: [ref, 'https://elsewhere.example/p.jpg'], forkedFrom: { publishedId: 'p0', slug: 's', authorHandle: 'proof', title: 'Rye' } },
      { sourceAttribution: '  ', ownWords: false },
    );
    expect(body.photos[0]).toMatch(/^data:image\/webp;base64,/);
    expect(body.photos[1]).toBe('https://elsewhere.example/p.jpg');
    expect(body).toMatchObject({ sourceLocalId: 'r1', sourceUpdatedAt: RYE.updatedAt, sourceAttribution: undefined });
    expect(body.forkedFrom).toEqual({ publishedId: 'p0', authorHandle: 'proof', title: 'Rye' });
  });
});

describe('the publish sheet', () => {
  it('asks a stranger to sign in, and says what publishing is', () => {
    renderScreen(<PublishSheet open onClose={() => {}} recipe={RYE} />);
    expect(screen.getByText(/needs an account with a confirmed email/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Publish' })).not.toBeInTheDocument();
  });

  it('tells an unconfirmed account where the link is', () => {
    setAccount('tok', { ...ADA, emailVerified: false });
    renderScreen(<PublishSheet open onClose={() => {}} recipe={RYE} />);
    expect(screen.getByText(/sent to ada@example.com/)).toBeInTheDocument();
  });

  it('says what will happen, publishes, and says where it landed', async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.publishRecipe).mockResolvedValue({ recipe: publication(), droppedPhotos: 1 });
    renderScreen(<PublishSheet open onClose={() => {}} recipe={RYE} />);

    expect(screen.getByText(/goes into the shared cookbook as @ada/)).toBeInTheDocument();
    expect(screen.getByText('Saved edits update the public page.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Publish' }));

    expect(await screen.findByText('Live in the shared cookbook.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Open the public page' })).toHaveAttribute('href', '/r/dark-rye');
    expect(screen.getByText("Photos from other sites weren't published.")).toBeInTheDocument();
  });

  it('says a held recipe is waiting, with the reason', async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.publishRecipe).mockResolvedValue({
      recipe: publication({ moderation: { state: 'pending', reason: 'Looks copied.' } }),
      droppedPhotos: 0,
    });
    renderScreen(<PublishSheet open onClose={() => {}} recipe={RYE} />);
    await user.click(screen.getByRole('button', { name: 'Publish' }));
    expect(await screen.findByText(/Waiting for a look before it goes live. Looks copied./)).toBeInTheDocument();
  });

  it('asks an imported recipe for its credit, starting from the site', async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.publishRecipe).mockRejectedValue(
      new ApiError('Credit the source, or confirm the words are yours.', 400, false, 'sourceAttribution'),
    );
    renderScreen(<PublishSheet open onClose={() => {}} recipe={{ ...RYE, sourceUrl: 'https://www.someblog.com/rye' }} />);

    expect(screen.getByLabelText('Credit')).toHaveValue('someblog.com');
    await user.clear(screen.getByLabelText('Credit'));
    await user.click(screen.getByRole('button', { name: 'Publish' }));
    expect(await screen.findByText(/Credit the source/)).toBeInTheDocument();
    expect(screen.getByLabelText('Credit')).toHaveAttribute('aria-invalid', 'true');
  });

  it('pushes an update, and unpublishes only after a second press', async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.unpublishRecipe).mockResolvedValue({ recipe: publication({ unpublishedAt: '2026-10-12' }) });
    const onClose = vi.fn();
    renderScreen(<PublishSheet open onClose={onClose} recipe={RYE} publication={publication()} />);

    expect(screen.getByRole('button', { name: 'Push update' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Unpublish' }));
    expect(api.unpublishRecipe).not.toHaveBeenCalled();
    expect(screen.getByText(/takes the public page down/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Unpublish now' }));
    await waitFor(() => expect(api.unpublishRecipe).toHaveBeenCalledWith('p1'));
    expect(onClose).toHaveBeenCalled();
  });
});

describe('the publish chip and the sheet it opens', () => {
  beforeEach(() => setAccount('tok', ADA));

  const renderChip = () => renderScreen(<Chip />);
  function Chip() {
    const [open, setOpen] = useState(false);
    const { byLocalId } = usePublications();
    return (
      <>
        <RecipeHeader recipe={RYE} ownRecipe={RYE} onPublish={() => setOpen(true)} />
        <PublishSheet open={open} onClose={() => setOpen(false)} recipe={RYE} publication={byLocalId.get('r1')} />
      </>
    );
  }

  it('reads live with edits, and offers to push them from the sheet, with the public page', async () => {
    const user = userEvent.setup();
    vi.mocked(api.getMyPublications).mockResolvedValue({ items: [publication({ sourceUpdatedAt: '2026-10-01T00:00:00.000Z' })] });
    renderChip();
    await user.click(await screen.findByRole('button', { name: /Public · edits not shared/ }));
    expect(screen.getAllByRole('button', { name: 'Push update' }).length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: 'Open the public page' })).toHaveAttribute('href', '/r/dark-rye');
  });

  it('says why a recipe was held back, and how to fix it, without red', async () => {
    const user = userEvent.setup();
    vi.mocked(api.getMyPublications).mockResolvedValue({
      items: [publication({ moderation: { state: 'rejected', reason: 'Credit the source.' } })],
    });
    renderChip();
    await user.click(await screen.findByRole('button', { name: /Held back/ }));
    const status = await screen.findByText(/Held back: Credit the source. Edit the recipe, then publish again./);
    expect(status).not.toHaveClass('text-fault');
  });

  it('is simply private when signed out', () => {
    setAccount(null);
    renderChip();
    expect(screen.getByRole('button', { name: /Private · this device/ })).toBeInTheDocument();
    expect(api.getMyPublications).not.toHaveBeenCalled();
  });
});

describe('photos on the publish sheet', () => {
  it("shows a photo from another site as one that won't publish, and offers to add one", () => {
    setAccount('tok', ADA);
    renderScreen(<PublishSheet open onClose={() => {}} recipe={{ ...RYE, imageUrls: ['https://someblog.example/cake.jpg'] }} />);
    expect(screen.getByText("Won't publish")).toBeInTheDocument();
    expect(screen.getByText("Photos from other sites aren't published. Add your own.")).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add a photo' })).toBeInTheDocument();
  });

  it('asks for nothing more once a photo of your own will go', async () => {
    setAccount('tok', ADA);
    const ref = await savePhoto(new Blob(['crumb'], { type: 'image/webp' }));
    renderScreen(<PublishSheet open onClose={() => {}} recipe={{ ...RYE, imageUrls: ['https://someblog.example/cake.jpg', ref] }} />);
    expect(screen.queryByRole('button', { name: 'Add a photo' })).not.toBeInTheDocument();
    expect(screen.getAllByText("Won't publish")).toHaveLength(1);
  });

  it("says your own photo failed, and why, instead of calling it someone else's", async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.publishRecipe).mockResolvedValue({ recipe: publication(), droppedPhotos: 0, failedPhotos: 1, photoProblem: 'storage' });
    renderScreen(<PublishSheet open onClose={() => {}} recipe={RYE} />);
    await user.click(screen.getByRole('button', { name: 'Publish' }));
    expect(await screen.findByText("Your photo wasn't published: photo uploads are off on the server.")).toHaveClass('text-fault');
    expect(screen.queryByText(/other sites/)).not.toBeInTheDocument();
  });

  it('sends your own photos first, so imported ones cannot crowd them out', async () => {
    const ref = await savePhoto(new Blob(['crumb'], { type: 'image/webp' }));
    const others = ['https://a.example/1.jpg', 'https://b.example/2.jpg', 'https://c.example/3.jpg'];
    expect(splitPhotos([...others, ref, 'https://res.cloudinary.com/demo/x.jpg'])).toEqual({
      going: [ref, 'https://res.cloudinary.com/demo/x.jpg'],
      staying: others,
    });
    const photos = await photosForPublishing([...others, ref]);
    expect(photos[0]).toMatch(/^data:image\/webp;base64,/);
    expect(photos).toHaveLength(3);
  });
});

describe('a public recipe follows its edits', () => {
  beforeEach(() => {
    vi.mocked(api.publishRecipe).mockReset();
    vi.mocked(api.getMyPublications).mockResolvedValue({ items: [publication({ ownWords: true })] });
  });

  function Saver({ recipe }: { recipe: typeof RYE }) {
    const autoPublish = useAutoPublish();
    const [said, setSaid] = useState('');
    return (
      <>
        <p>{autoPublish.isPublic(recipe._id) ? 'public' : 'private'}</p>
        <button type="button" onClick={() => setSaid(String(autoPublish.afterSave(recipe)))}>
          Save
        </button>
        <button type="button" onClick={() => autoPublish.offerBakePhoto(recipe._id, 'photo:bake', 'Bake logged · publish its photo?')}>
          Log bake
        </button>
        <output>{said}</output>
      </>
    );
  }
  const renderSaver = (recipe = RYE) =>
    renderScreen(
      <ToastProvider>
        <Saver recipe={recipe} />
      </ToastProvider>,
    );

  it('pushes a saved edit under the credit it was published with, and says so', async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.publishRecipe).mockResolvedValue({ recipe: publication(), droppedPhotos: 0 });
    renderSaver({ ...RYE, sourceUrl: 'https://someblog.example/rye' });
    await screen.findByText('public');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Saved · public page updated')).toBeInTheDocument();
    expect(api.publishRecipe).toHaveBeenCalledWith(expect.objectContaining({ sourceLocalId: 'r1', ownWords: true }));
  });

  it('leaves a private recipe alone', async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.getMyPublications).mockResolvedValue({ items: [] });
    renderSaver();
    await waitFor(() => expect(api.getMyPublications).toHaveBeenCalled());
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(screen.getByText('false')).toBeInTheDocument();
    expect(api.publishRecipe).not.toHaveBeenCalled();
  });

  it('says when the push failed, and offers to try again', async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.publishRecipe).mockRejectedValueOnce(new Error('offline')).mockResolvedValue({ recipe: publication(), droppedPhotos: 0 });
    renderSaver();
    await screen.findByText('public');
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(await screen.findByText('Saved · public page not updated')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Retry' }));
    expect(await screen.findByText('Saved · public page updated')).toBeInTheDocument();
  });

  it("asks before a bake's photo goes public, and publishes it only on yes", async () => {
    const user = userEvent.setup();
    setAccount('tok', ADA);
    vi.mocked(api.publishRecipe).mockResolvedValue({ recipe: publication(), droppedPhotos: 0 });
    await seed('recipes', [RYE]);
    renderSaver();
    await screen.findByText('public');
    await user.click(screen.getByRole('button', { name: 'Log bake' }));
    expect(screen.getByText('Bake logged · publish its photo?')).toBeInTheDocument();
    expect(api.publishRecipe).not.toHaveBeenCalled();
    await user.click(screen.getByRole('button', { name: 'Publish photo' }));
    expect(await screen.findByText('Cover set · public page updated')).toBeInTheDocument();
    expect((await repo.getRecipe('r1'))?.imageUrls[0]).toBe('photo:bake');
  });

  it('reports where the public page stands after a push', () => {
    const result = (over: Partial<Publication>, extra = {}) => ({ recipe: publication(over), droppedPhotos: 0, ...extra });
    expect(pushedMessage(result({}))).toEqual({ message: 'Saved · public page updated', tone: 'ink' });
    expect(pushedMessage(result({ moderation: { state: 'pending', reason: '' } })).message).toBe('Saved · public update waiting for review');
    expect(pushedMessage(result({}, { failedPhotos: 1, photoProblem: 'size' }))).toEqual({
      message: 'Saved · public page updated, but the photo is too large',
      tone: 'fault',
    });
  });
});
