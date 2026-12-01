import { useCallback } from 'react';
import { useToast } from '../components/ui/toastContext';
import type { PublishResult } from './api';
import { publishBody } from './publication';
import { usePublications, usePublishRecipe, useUpdateRecipe } from './queries';
import { repo } from './repo';
import type { Publication, Recipe } from './types';

/*
 * A public recipe follows its edits (decided 2026-11-30, by the owner).
 *
 * Publishing still copies — the public page is a snapshot in its own
 * collection, never a flag on the private record — but the snapshot is no
 * longer taken only by hand. Saving an edit to a recipe that is public pushes
 * the update at once and says so; "Saved, but the public page still shows the
 * old photo" was the confusion that settled it. A bake is different: its photo
 * goes public only when the baker says yes, so the toast after it asks.
 */

/** Why the author's own photograph did not go up, said as the tail of a sentence. */
export function photoTrouble(result: Pick<PublishResult, 'failedPhotos' | 'photoProblem'>): string | null {
  if (!result.failedPhotos) return null;
  if (result.photoProblem === 'storage') return 'photo uploads are off on the server';
  if (result.photoProblem === 'size') return 'the photo is too large';
  return "the photo didn't upload";
}

/** The one line a push reports: where the public page stands now. */
export function pushedMessage(result: PublishResult, saved = 'Saved'): { message: string; tone: 'ink' | 'fault' } {
  const state = result.recipe.moderation.state;
  if (state === 'pending') return { message: `${saved} · public update waiting for review`, tone: 'ink' };
  if (state === 'rejected') return { message: `${saved} · public update held back`, tone: 'fault' };
  const trouble = photoTrouble(result);
  return trouble
    ? { message: `${saved} · public page updated, but ${trouble}`, tone: 'fault' }
    : { message: `${saved} · public page updated`, tone: 'ink' };
}

/** The body a push sends: the recipe as it is now, under the credit it was published with. */
export function pushBody(recipe: Recipe, publication: Publication) {
  return publishBody(recipe, { sourceAttribution: publication.sourceAttribution ?? '', ownWords: !!publication.ownWords });
}

export function useAutoPublish() {
  const { byLocalId } = usePublications();
  const publish = usePublishRecipe();
  const updateRecipe = useUpdateRecipe();
  const toast = useToast();

  const push = useCallback(
    async (recipe: Recipe, publication: Publication, saved: string): Promise<void> => {
      toast.show({ message: `${saved} · updating the public page` });
      try {
        const result = await publish.mutateAsync(await pushBody(recipe, publication));
        const { message, tone } = pushedMessage(result, saved);
        toast.show({
          message,
          tone,
          action: result.photoProblem === 'upload' ? { label: 'Retry', onAction: () => void push(recipe, publication, saved) } : undefined,
        });
      } catch {
        toast.show({
          message: `${saved} · public page not updated`,
          tone: 'fault',
          action: { label: 'Retry', onAction: () => void push(recipe, publication, saved) },
        });
      }
    },
    [publish, toast],
  );

  /**
   * After a recipe is saved: when it is public, push the update and report it,
   * and return true; otherwise return false and leave the "Saved" to the caller.
   */
  const afterSave = useCallback(
    (recipe: Recipe, saved = 'Saved'): boolean => {
      const publication = byLocalId.get(recipe._id);
      if (!publication) return false;
      void push(recipe, publication, saved);
      return true;
    },
    [byLocalId, push],
  );

  /**
   * After a bake with a photograph, on a recipe that is public: ask before the
   * photo goes public. Yes makes it the cover and pushes the update; the
   * recipe is read when the answer comes, so it is the recipe as it is then.
   * Returns false, and asks nothing, when the recipe is private.
   */
  const offerBakePhoto = useCallback(
    (recipeId: string, photo: string, asked: string): boolean => {
      const publication = byLocalId.get(recipeId);
      if (!publication) return false;
      toast.show({
        message: asked,
        duration: 10_000,
        action: {
          label: 'Publish photo',
          onAction: async () => {
            try {
              const recipe = await repo.getRecipe(recipeId);
              if (!recipe) return;
              const next =
                recipe.imageUrls?.[0] === photo
                  ? recipe
                  : await updateRecipe.mutateAsync({
                      id: recipe._id,
                      data: { imageUrls: [photo, ...(recipe.imageUrls ?? []).filter((u) => u !== photo)] },
                    });
              await push(next, publication, 'Cover set');
            } catch {
              toast.show({ message: "Couldn't set the cover photo. Try again.", tone: 'fault' });
            }
          },
        },
      });
      return true;
    },
    [byLocalId, push, toast, updateRecipe],
  );

  return { afterSave, offerBakePhoto, isPublic: (id: string) => byLocalId.has(id) };
}
