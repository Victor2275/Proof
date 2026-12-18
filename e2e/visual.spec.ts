import { test, expect, type Page } from '@playwright/test';
import { pinEnvironment, useTheme } from './fixtures';

/*
 * Visual regression baselines — REWORK_PLAN.md Phase 8.
 *
 * One image per surface per theme, at both a desktop and a phone width. Nine
 * phases rebuilt every one of these by hand; the baselines are what stop the
 * tenth change quietly undoing one.
 *
 * These are deliberately whole-page shots. The unit suite already asserts
 * behaviour in detail; what it cannot see is a panel losing its rule, a row
 * wrapping at 390px, or light mode turning to soup — which is exactly what a
 * design rework regresses.
 */

const SURFACES = [
  { name: 'dashboard', path: '/', settle: 'text=72-Hour Sourdough' },
  { name: 'recipe-viewer', path: '/recipe/r-sourdough', settle: 'text=Ingredients' },
  { name: 'editor', path: '/edit/r-sourdough', settle: 'h2#edit-method' },
  { name: 'editor-new', path: '/new', settle: 'text=Start from a link, text or a photograph' },
  { name: 'notes', path: '/notes', settle: "text=Anything that isn't a recipe" },
  { name: 'settings', path: '/settings', settle: 'text=Appearance' },
  { name: 'bakes', path: '/bakes', settle: 'body' },
  { name: 'bakes-by-recipe', path: '/bakes?view=recipe', settle: 'body' },
  { name: 'cookbook-index', path: '/?view=az', settle: 'nav[aria-label="Jump to a letter"]' },
  { name: 'cookbook-chapter', path: '/?chapter=Breads', settle: 'h1:has-text("Breads")' },
  { name: 'shop', path: '/shop', settle: 'text=To buy' },
  { name: 'shop-cupboard', path: '/shop?view=cupboard', settle: 'text=Add to the cupboard' },
  { name: 'not-found', path: '/no-such-page', settle: "text=That page isn't in this book." },
  { name: 'shared-recipe', path: '/r/prawn-stir-fry', settle: 'text=Save to my cookbook' },
  { name: 'discover', path: '/discover', settle: 'text=Prawn Stir-Fry' },
  { name: 'profile', path: '/@proof', settle: 'text=The library this cookbook started from.' },
] as const;

/**
 * Waits for the page to stop moving: fonts loaded, images decoded, no skeleton
 * left. Without this the shot races the self-hosted faces and every baseline
 * differs by a few pixels of fallback metrics.
 */
async function settle(page: Page, selector: string) {
  await page.locator(selector).first().waitFor({ state: 'visible', timeout: 15_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => {
    const images = Array.from(document.images);
    return images.every((img) => img.complete);
  });
  await expect(page.locator('.animate-pulse')).toHaveCount(0);
}

for (const theme of ['dark', 'light'] as const) {
  test.describe(`${theme} theme`, () => {
    for (const surface of SURFACES) {
      test(`${surface.name}`, async ({ page }) => {
        await useTheme(page, theme);
        await pinEnvironment(page);
        await page.goto(surface.path);
        await settle(page, surface.settle);

        await expect(page).toHaveScreenshot(`${surface.name}-${theme}.png`, {
          fullPage: true,
        });
      });
    }
  });
}

/*
 * A stranger's cookbook: empty, and offered a shelf from the shared cookbook
 * (decisions B15–B17). It is the first screen most people will ever judge.
 */
for (const theme of ['dark', 'light'] as const) {
  test(`starter shelf (${theme})`, async ({ page }) => {
    await useTheme(page, theme);
    await pinEnvironment(page, { emptyCookbook: true });
    await page.goto('/');
    await settle(page, 'text=Or start from one of these');

    await expect(page).toHaveScreenshot(`starter-shelf-${theme}.png`, { fullPage: true });
  });
}

/*
 * The landing page is the one surface routed outside the app shell, and the one
 * a stranger sees. Shot under reduced motion, as every baseline is held still.
 */
test.describe('landing page', () => {
  for (const theme of ['dark', 'light'] as const) {
    test(`held still, ${theme}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await useTheme(page, theme);
      await pinEnvironment(page);
      await page.goto('/welcome');
      await settle(page, 'text=Your recipes, and what happened');

      // No app chrome: a stranger has not entered the product yet.
      await expect(page.getByRole('navigation')).toHaveCount(0);

      await expect(page).toHaveScreenshot(`landing-${theme}.png`, { fullPage: true });
    });
  }
});

/*
 * Overlays. The Sheet primitive replaced eleven hand-rolled scrims, so the
 * scrim's blur, the panel's head and the foot's controls are worth a baseline
 * of their own.
 */
test.describe('overlays', () => {
  /*
   * The centred dialog is the desktop reading of the primitive; the phone gets
   * its own case below, because a sheet that rises from the bottom edge is a
   * different shape rather than the same one squeezed.
   */
  test.describe('as a dialog', () => {
    test('delete confirmation sheet', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'the desktop reading');
      await useTheme(page, 'dark');
      await pinEnvironment(page);
      await page.goto('/notes');
      await settle(page, "text=Anything that isn't a recipe");

      await page.getByRole('button', { name: 'Delete Starter timing' }).click();
      await expect(page.getByRole('dialog', { name: 'Delete note' })).toBeVisible();

      await expect(page).toHaveScreenshot('sheet-confirm-dark.png');
    });

    test('sub-recipe link sheet', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'the desktop reading');
      await useTheme(page, 'dark');
      await pinEnvironment(page);
      await page.goto('/edit/r-sourdough');
      await settle(page, 'h2#edit-method');

      await page.getByRole('button', { name: 'Step 1: move, link or remove' }).click();
      await page.getByRole('menuitem', { name: 'Link a recipe to it' }).click();
      await expect(page.getByRole('dialog')).toBeVisible();

      await expect(page).toHaveScreenshot('sheet-link-dark.png');
    });
  });

  test.describe('as a bottom sheet', () => {
    // The notes list is unreachable on a phone any other way — the rail it
    // lives in is `hidden md:block`.
    test('the notes list', async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'mobile', 'the phone reading');
      await useTheme(page, 'dark');
      await pinEnvironment(page);
      await page.goto('/notes');
      await settle(page, "text=Anything that isn't a recipe");

      await page.getByRole('button', { name: /All notes/i }).click();
      await expect(page.getByRole('dialog', { name: /Notes/ })).toBeVisible();

      await expect(page).toHaveScreenshot('sheet-bottom-dark.png');
    });
  });
});

/*
 * The floor, not a baseline: 375px is the narrowest the layouts must survive,
 * and nothing may scroll sideways there. Asserted rather than photographed,
 * because it is a fact about the layout and not a matter of taste.
 */
test.describe('375px floor', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const surface of SURFACES) {
    test(`${surface.name} does not scroll sideways`, async ({ page }) => {
      await useTheme(page, 'dark');
      await pinEnvironment(page);
      await page.goto(surface.path);
      await settle(page, surface.settle);

      /*
       * Polled rather than measured once. Under a full parallel run the layout
       * can still be settling when a single evaluate lands — an image sizing, a
       * font swapping — and a one-shot read turned this into a flake that
       * passed on its own and failed in the suite. The claim is about the
       * settled layout, so the assertion waits for one.
       */
      await expect
        .poll(
          () =>
            page.evaluate(() => {
              const el = document.scrollingElement!;
              return el.scrollWidth - el.clientWidth;
            }),
          { timeout: 5_000, message: 'the page still scrolls sideways at 375px' },
        )
        .toBeLessThanOrEqual(0);
    });
  }
});
