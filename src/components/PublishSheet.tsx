import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { ImagePlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ApiError } from '../lib/api';
import { usePlan, useSession } from '../lib/session';
import { requestAccount } from '../lib/accountPrompt';
import { usePublishRecipe, useUnpublishRecipe, useUpdateRecipe } from '../lib/queries';
import { photoTrouble } from '../lib/autoPublish';
import { savePhoto } from '../lib/repo/photos';
import { creditFromUrl, publishBody, splitPhotos } from '../lib/publication';
import type { Publication, Recipe } from '../lib/types';
import { Button, Field, Photo, Sheet, buttonClassName, cn } from './ui';

/*
 * Publishing a recipe to the shared cookbook, or pushing an update to it.
 *
 * Publishing is the one mistake that is hard to take back, so the sheet says
 * plainly what will happen before it happens: a copy goes public, the recipe
 * here stays private and editable, and later edits stay private until pushed.
 * An imported recipe is asked for its credit (the attribution rule), with the
 * site's name to start from. Afterwards it says where the recipe landed —
 * live, or waiting for a look — and what stayed behind.
 *
 * The photographs are shown, not counted: the ones that go, and the ones from
 * other sites, dimmed, that never do. "1 from other sites stay behind" in
 * small grey type was missed by the site's own owner, who then could not see
 * why the public page had no picture. With none of the author's own going, the
 * sheet offers to add one here. Saved edits to a public recipe update it on
 * their own (autoPublish.ts), so this sheet is for the first publish and for
 * taking a recipe down.
 */

export interface PublishSheetProps {
  open: boolean;
  onClose: () => void;
  recipe: Recipe;
  publication?: Publication;
}

type Outcome = { state: 'approved' | 'pending' | 'rejected'; slug: string; reason: string; droppedPhotos: number; trouble: string | null };

export default function PublishSheet({ open, onClose, recipe, publication }: PublishSheetProps) {
  const formId = useId();
  const { session } = useSession();
  const { can } = usePlan();
  const publish = usePublishRecipe();
  const unpublish = useUnpublishRecipe();
  const updateRecipe = useUpdateRecipe();
  const photoInput = useRef<HTMLInputElement>(null);
  const [addingPhoto, setAddingPhoto] = useState(false);
  const imported = !!recipe.sourceUrl;
  const [credit, setCredit] = useState('');
  const [ownWords, setOwnWords] = useState(false);
  const [error, setError] = useState<{ message: string; field?: string } | null>(null);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [confirmingUnpublish, setConfirmingUnpublish] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCredit(publication?.sourceAttribution || creditFromUrl(recipe.sourceUrl));
    setOwnWords(false);
    setError(null);
    setOutcome(null);
    setConfirmingUnpublish(false);
  }, [open, publication, recipe.sourceUrl]);

  const live = !!publication && !publication.unpublishedAt;
  const { going, staying } = splitPhotos(recipe.imageUrls ?? []);

  const addPhoto = async (file: File | undefined) => {
    if (!file) return;
    setAddingPhoto(true);
    setError(null);
    try {
      const ref = await savePhoto(file);
      await updateRecipe.mutateAsync({ id: recipe._id, data: { imageUrls: [...(recipe.imageUrls ?? []), ref] } });
    } catch {
      setError({ message: "That photo couldn't be saved on this device. Try another." });
    } finally {
      setAddingPhoto(false);
    }
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const result = await publish.mutateAsync(await publishBody(recipe, { sourceAttribution: imported ? credit : '', ownWords }));
      const copy = result.recipe;
      setOutcome({
        state: copy.moderation.state,
        slug: copy.slug,
        reason: copy.moderation.reason,
        droppedPhotos: result.droppedPhotos,
        trouble: photoTrouble(result),
      });
    } catch (err) {
      setError({
        message: err instanceof Error ? err.message : "That couldn't be published. Your recipe is unchanged.",
        field: err instanceof ApiError ? err.field : undefined,
      });
    }
  };

  const takeDown = async () => {
    if (!publication) return;
    setError(null);
    try {
      await unpublish.mutateAsync(publication._id);
      onClose();
    } catch (err) {
      setError({ message: err instanceof Error ? err.message : "That couldn't be unpublished. Try again." });
    }
  };

  const title = live ? 'Push update' : 'Publish';

  // Not signed in, or not yet confirmed: say what it takes, and nothing else.
  if (!session.user || !can('publish')) {
    return (
      <Sheet open={open} onClose={onClose} title={title} size="sm" footer={<Button onClick={onClose}>Close</Button>}>
        <div className="flex flex-col gap-3 text-sm">
          <p className="text-ink">
            Publishing needs an account with a confirmed email.
          </p>
          {!session.user ? (
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => requestAccount('signin', 'Sign in to publish this recipe.')}>Sign in</Button>
              <Button variant="ghost" onClick={() => requestAccount('signup')}>
                Create an account
              </Button>
            </div>
          ) : (
            <p className="text-ink-muted">The confirmation link is in the message sent to {session.user.email}.</p>
          )}
        </div>
      </Sheet>
    );
  }

  if (outcome) {
    return (
      <Sheet open={open} onClose={onClose} title={title} size="sm" footer={<Button onClick={onClose}>Done</Button>}>
        <div className="flex flex-col gap-3 text-sm" role="status">
          {outcome.state === 'approved' ? (
            <>
              <p className="text-ink">Live in the shared cookbook.</p>
              <Link to={`/r/${outcome.slug}`} className={buttonClassName({ variant: 'secondary', className: 'self-start' })} onClick={onClose}>
                Open the public page
              </Link>
            </>
          ) : (
            <p className="text-ink">
              Waiting for a look before it goes live.{outcome.reason ? ` ${outcome.reason}` : ''} You'll see it here
              when it does.
            </p>
          )}
          {outcome.trouble ? (
            <p className="text-fault" role="alert">
              Your photo wasn't published: {outcome.trouble}.
            </p>
          ) : null}
          {outcome.droppedPhotos > 0 ? <p className="text-ink-muted">Photos from other sites weren't published.</p> : null}
        </div>
      </Sheet>
    );
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          {live ? (
            confirmingUnpublish ? (
              <Button variant="danger" onClick={takeDown} busy={unpublish.isPending}>
                Unpublish now
              </Button>
            ) : (
              <Button variant="ghost" onClick={() => setConfirmingUnpublish(true)}>
                Unpublish
              </Button>
            )
          ) : (
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          )}
          <Button variant="primary" type="submit" form={formId} busy={publish.isPending}>
            {live ? 'Push update' : 'Publish'}
          </Button>
        </>
      }
    >
      <form id={formId} onSubmit={submit} className="flex flex-col gap-4" noValidate>
        {/* Where it stands now, said in words: held back with the reason and the fix, never in red. */}
        {publication?.moderation.state === 'rejected' && live ? (
          <p className="text-sm text-ink" role="status">
            Held back: {publication.moderation.reason || 'it needs another look.'} Edit the recipe, then publish again.
          </p>
        ) : publication?.moderation.state === 'pending' && live ? (
          <p className="text-sm text-ink" role="status">
            Waiting for review.{publication.moderation.reason ? ` ${publication.moderation.reason}` : ''}
          </p>
        ) : live ? (
          <Link
            to={`/r/${publication!.slug}`}
            onClick={onClose}
            className={buttonClassName({ variant: 'secondary', size: 'sm', className: 'self-start' })}
          >
            Open the public page
          </Link>
        ) : null}
        <p className="text-sm text-ink">
          {live
            ? 'The public copy is replaced with this recipe as it is now, at the same address.'
            : `A copy of "${recipe.title}" goes into the shared cookbook as @${session.user.handle}.`}
        </p>
        <p className="text-sm text-ink-muted">Saved edits update the public page.</p>

        <div className="flex flex-col gap-2 border-t border-rule pt-4">
          <p className="ui-label text-ink">Photos</p>
          {going.length + staying.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {[...going, ...staying].map((ref, i) => {
                const stays = i >= going.length;
                return (
                  <li key={ref} className="flex w-16 flex-col gap-1">
                    <Photo
                      src={ref}
                      alt={stays ? `Photo ${i + 1}, from another site` : `Photo ${i + 1}`}
                      className={cn('h-16 w-16 rounded-key object-cover', stays && 'opacity-40')}
                    />
                    {stays ? <span className="text-[0.75rem] leading-tight text-ink-muted">Won&apos;t publish</span> : null}
                  </li>
                );
              })}
            </ul>
          ) : null}
          {going.length === 0 ? (
            <>
              <p className="text-sm text-ink">
                {staying.length > 0 ? "Photos from other sites aren't published. Add your own." : 'No photo.'}
              </p>
              <input
                ref={photoInput}
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label="Add a photo"
                onChange={(e) => {
                  void addPhoto(e.target.files?.[0]);
                  e.target.value = '';
                }}
              />
              <Button
                className="self-start"
                busy={addingPhoto}
                icon={<ImagePlus className="h-4 w-4" aria-hidden="true" />}
                onClick={() => photoInput.current?.click()}
              >
                Add a photo
              </Button>
            </>
          ) : null}
        </div>

        {imported ? (
          <div className="flex flex-col gap-3 border-t border-rule pt-4">
            <Field
              label="Credit"
              value={credit}
              onChange={(e) => setCredit(e.target.value)}
              error={error?.field === 'sourceAttribution' ? error.message : undefined}
              hint={`Imported from ${creditFromUrl(recipe.sourceUrl)}. The credit shows under the title.`}
            />
            <label className="flex min-h-11 items-center gap-3 text-sm text-ink">
              <input type="checkbox" checked={ownWords} onChange={(e) => setOwnWords(e.target.checked)} className="h-5 w-5" />
              The method and description are in my own words
            </label>
          </div>
        ) : null}

        {error && error.field !== 'sourceAttribution' ? (
          <p className="text-sm text-fault" role="alert">
            {error.message}
          </p>
        ) : null}
        {confirmingUnpublish ? (
          <p className="text-sm text-ink" role="alert">
            Unpublishing takes the public page down. Copies other people saved stay with them.
          </p>
        ) : null}
      </form>
    </Sheet>
  );
}
