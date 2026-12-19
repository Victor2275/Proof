import { Router, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import * as cheerio from 'cheerio';
import { aiCacheKey, cachedAnswer, rememberAnswer } from '../services/aiCache.js';
import { aiGate, followUpKey, grantFollowUp, requireAi, spendFollowUp, type AiWaiver } from '../services/aiQuota.js';
import { getFlashJsonModel, isGeminiConfigured, isTimeout } from '../services/gemini.js';
import { parseIngredient } from '../services/ingredientParser.js';
import { normaliseAiRecipe, PHOTO_PROMPT, RECIPE_SCHEMA, restructurePrompt } from '../services/recipePrompt.js';
import { fetchPublicPage, UnsafeUrlError } from '../services/safeFetch.js';
import {
  ADJUSTMENT_SCHEMA,
  adjustmentPrompt,
  MAX_SUBSTITUTE_CHARS,
  normaliseAdjustment,
  normaliseSubstitutions,
  readAdjustRecipe,
  SUBSTITUTIONS_SCHEMA,
  substitutionsPrompt,
} from '../services/substitutionPrompt.js';

/*
 * The AI, and the import that sits beside it. Every route here costs money or
 * fetches on a user's behalf, so each is behind requireAi (a Pro account, or a
 * confirmed account's monthly allowance) and each bounds its input.
 */
const router = Router();

/** A burst limit per caller, on top of the monthly allowance. On the routes, so nothing else is counted. */
const aiLimiter = rateLimit({ windowMs: 60_000, limit: 10, message: { error: 'AI rate limit reached. Try again in a minute.' } });

/** The longest raw text the restructure will send to the model. */
export const MAX_RESTRUCTURE_CHARS = 20_000;

/** The largest photograph of a page the reader accepts, after decoding. The app sends ~1 MB. */
export const MAX_PAGE_PHOTO_BYTES = 4 * 1024 * 1024;

// POST /api/extract
router.post('/extract', aiLimiter, requireAi, async (req: Request, res: Response) => {
  try {
    const { url } = req.body;
    if (!url || typeof url !== 'string') return res.status(400).json({ error: 'URL is required' });

    const { url: targetUrl, html } = await fetchPublicPage(url);

    const $ = cheerio.load(html);
    let recipeData: any = null;

    $('script[type="application/ld+json"]').each((_, el) => {
      try {
        const json = JSON.parse($(el).html()!);
        const objects = Array.isArray(json) ? json : (json['@graph'] ? json['@graph'] : [json]);
        for (const obj of objects) {
          if (obj['@type'] === 'Recipe' || (Array.isArray(obj['@type']) && obj['@type'].includes('Recipe'))) {
            recipeData = obj;
            return false;
          }
        }
      } catch { /* ignore parse errors */ }
    });

    if (!recipeData) return res.status(404).json({ error: 'No schema.org/Recipe data found.' });

    const parseDuration = (isoStr: string) => {
      if (!isoStr) return '';
      const match = isoStr.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
      if (!match) return isoStr;
      const hours = parseInt(match[1] || '0');
      const mins = parseInt(match[2] || '0');
      const total = (hours * 60) + mins;
      return total ? total.toString() : '';
    };

    const getImageUrl = (image: any): string => {
      if (!image) return '';
      if (typeof image === 'string') return image;
      if (Array.isArray(image)) return image.length > 0 ? getImageUrl(image[0]) : '';
      if (image.url) return image.url;
      return '';
    };

    const extractSteps = (steps: any[]): string[] => {
      let result: string[] = [];
      if (Array.isArray(steps)) {
        steps.forEach(step => {
          if (typeof step === 'string') result.push(step);
          else if (step['@type'] === 'HowToSection' && step.itemListElement) {
            result.push(step.name ? `--- ${step.name} ---` : '---');
            result = result.concat(extractSteps(step.itemListElement));
          } else if (step.text) result.push(step.text);
        });
      }
      return result;
    };

    let instructions = extractSteps(recipeData.recipeInstructions);
    if (instructions.length === 0 && typeof recipeData.recipeInstructions === 'string') {
      instructions.push(recipeData.recipeInstructions.replace(/<[^>]*>?/gm, '').trim());
    }

    const keywords = recipeData.keywords;
    const tags = Array.isArray(keywords) ? keywords : (typeof keywords === 'string' ? keywords.split(',').map((k: string) => k.trim()) : []);

    const extracted = {
      title: recipeData.name || '',
      description: recipeData.description || '',
      imageUrls: getImageUrl(recipeData.image) ? [getImageUrl(recipeData.image)] : [],
      prepTime: parseDuration(recipeData.prepTime),
      cookTime: parseDuration(recipeData.cookTime),
      servings: parseInt(recipeData.recipeYield) || 4,
      difficulty: 'Medium',
      tags,
      ingredients: Array.isArray(recipeData.recipeIngredient) ? recipeData.recipeIngredient.map(parseIngredient) : [],
      instructions,
      labNotes: `Extracted from: ${targetUrl}`,
      sourceUrl: targetUrl,
    };

    // The photograph stays where it is: the device keeps its own copy, and a
    // recipe's images go to Cloudinary only if it is published.
    res.json(extracted);
  } catch (err: any) {
    if (err instanceof UnsafeUrlError) return res.status(400).json({ error: err.message });
    res.status(500).json({ error: err.message });
  }
});

/** What a slow or failed answer says. Every model running out of time is worth naming. */
const aiFailure = (res: Response, err: unknown, fallback: string) =>
  isTimeout(err)
    ? res.status(504).json({ error: 'The AI took too long to answer.' })
    : res.status(500).json({ error: (err as Error)?.message || fallback });

// POST /api/ai-restructure
router.post('/ai-restructure', aiLimiter, requireAi, async (req: Request, res: Response) => {
  try {
    const { rawText } = req.body;
    if (typeof rawText !== 'string' || !rawText.trim()) return res.status(400).json({ error: 'There is no text to restructure.' });
    if (rawText.length > MAX_RESTRUCTURE_CHARS) {
      return res.status(413).json({ error: 'That text is too long to restructure in one go. Trim it to the recipe itself.' });
    }
    if (!isGeminiConfigured()) return res.status(503).json({ error: 'AI features are currently unavailable (missing GEMINI_API_KEY in .env).' });

    const model = getFlashJsonModel(RECIPE_SCHEMA, { thinking: 'medium' })!;
    const result = await model.generateContent(restructurePrompt(rawText));
    res.json(normaliseAiRecipe(JSON.parse(result.response.text())));
  } catch (err) {
    console.error('AI Restructure Error:', err);
    aiFailure(res, err, 'Failed to restructure recipe using AI.');
  }
});

/*
 * POST /api/ai-photo — a photographed page of a cookbook, or a recipe card,
 * read into a recipe ("Photograph a page"). The photograph is
 * sent to the model once and kept nowhere on the server.
 */
router.post('/ai-photo', aiLimiter, requireAi, async (req: Request, res: Response) => {
  try {
    const { image } = req.body ?? {};
    const match = typeof image === 'string' ? image.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/) : null;
    if (!match) return res.status(400).json({ error: 'Send the page as a JPEG, PNG or WebP photograph.' });
    const [, mimeType, data] = match;
    if (Math.floor((data.length * 3) / 4) > MAX_PAGE_PHOTO_BYTES) {
      return res.status(413).json({ error: 'That photograph is too large. Take it again a little further away.' });
    }
    if (!isGeminiConfigured()) return res.status(503).json({ error: 'AI features are currently unavailable (missing GEMINI_API_KEY in .env).' });

    const model = getFlashJsonModel(RECIPE_SCHEMA, { thinking: 'medium' })!;
    const result = await model.generateContent([PHOTO_PROMPT, { inlineData: { data, mimeType } }]);
    const recipe = normaliseAiRecipe(JSON.parse(result.response.text()));
    if (!recipe.title) return res.status(422).json({ error: "No recipe could be read in that photograph. Try a sharper, flatter picture of the page." });
    res.json(recipe);
  } catch (err) {
    console.error('AI Photo Error:', err);
    aiFailure(res, err, 'Failed to read the photograph.');
  }
});

/*
 * A small ask: the Lite models first, little thinking, and a short wait before
 * the next is asked. Reading a recipe follows a page of rules, so restructure
 * and the photograph keep "medium"; substitutions need "minimal", and working a
 * recipe through for one swap, "low".
 */
const SUBSTITUTIONS_TIMEOUT_MS = 10_000;
const ADJUST_TIMEOUT_MS = 25_000;

const readSubstitutionsAsk = (body: any) => ({
  ingredientName: typeof body?.ingredientName === 'string' ? body.ingredientName.trim().slice(0, MAX_SUBSTITUTE_CHARS) : '',
  recipeTitle: typeof body?.recipeTitle === 'string' ? body.recipeTitle.trim().slice(0, 120) : '',
});

const substitutionsKey = ({ ingredientName, recipeTitle }: ReturnType<typeof readSubstitutionsAsk>) =>
  ingredientName ? aiCacheKey('substitutions', ingredientName.toLowerCase(), recipeTitle.toLowerCase()) : null;

const readAdjustAsk = (body: any) => {
  const recipe = readAdjustRecipe(body?.recipe);
  const line = Number.isInteger(body?.line) ? body.line : 0;
  const substitute = typeof body?.substitute === 'string' ? body.substitute.trim().slice(0, MAX_SUBSTITUTE_CHARS) : '';
  if (!recipe || !substitute || line < 1 || line > recipe.ingredients.length) return null;
  // The name the substitutions were asked for, which ties the two calls together.
  const ingredientName = typeof body?.ingredientName === 'string' && body.ingredientName.trim()
    ? body.ingredientName.trim().slice(0, MAX_SUBSTITUTE_CHARS)
    : recipe.ingredients[line - 1].name.split(',')[0].trim();
  return { recipe, line, substitute, ingredientName, key: aiCacheKey('adjust', recipe, line, substitute.toLowerCase()) };
};

/** Substitutions run free when the cache already holds them. */
const substitutionsWaiver: AiWaiver = async (req) => {
  const key = substitutionsKey(readSubstitutionsAsk(req.body));
  return key && cachedAnswer(key) ? {} : null;
};

/** An adjustment runs free from the cache, or as the one already paid for by its substitutions. */
const adjustWaiver: AiWaiver = async (req, userId) => {
  const ask = readAdjustAsk(req.body);
  if (!ask) return null;
  if (cachedAnswer(ask.key)) return {};
  const followUp = followUpKey(ask.recipe.title, ask.ingredientName);
  return (await spendFollowUp(userId, followUp)) ? { undo: () => grantFollowUp(userId, followUp) } : null;
};

// POST /api/ai-substitutions
router.post('/ai-substitutions', aiLimiter, aiGate(substitutionsWaiver), async (req: Request, res: Response) => {
  try {
    const ask = readSubstitutionsAsk(req.body);
    const key = substitutionsKey(ask);
    if (!key) return res.status(400).json({ error: 'Ingredient name required' });

    const known = cachedAnswer<ReturnType<typeof normaliseSubstitutions>>(key);
    if (known) return res.json({ substitutions: known });
    if (!isGeminiConfigured()) return res.status(503).json({ error: 'AI features unavailable (missing GEMINI_API_KEY).' });

    const model = getFlashJsonModel(SUBSTITUTIONS_SCHEMA, { prefer: 'lite', timeoutMs: SUBSTITUTIONS_TIMEOUT_MS, thinking: 'minimal' })!;
    const result = await model.generateContent(substitutionsPrompt(ask.ingredientName, ask.recipeTitle));
    const substitutions = normaliseSubstitutions(JSON.parse(result.response.text()));
    if (substitutions.length) rememberAnswer(key, substitutions);
    if (res.locals.aiCharged) await grantFollowUp(res.locals.aiUserId, followUpKey(ask.recipeTitle, ask.ingredientName));
    res.json({ substitutions });
  } catch (err) {
    console.error('AI Substitution Error:', err);
    aiFailure(res, err, 'Failed to generate AI substitutions.');
  }
});

/*
 * POST /api/ai-adjust — the recipe worked through for one substitute: the
 * lines and steps that change, and what to expect. A preview: nothing is
 * saved, here or on the device.
 */
router.post('/ai-adjust', aiLimiter, aiGate(adjustWaiver), async (req: Request, res: Response) => {
  try {
    const ask = readAdjustAsk(req.body);
    if (!ask) return res.status(400).json({ error: 'Name the substitute and the ingredient it replaces.' });

    const known = cachedAnswer(ask.key);
    if (known) return res.json(known);
    if (!isGeminiConfigured()) return res.status(503).json({ error: 'AI features unavailable (missing GEMINI_API_KEY).' });

    const model = getFlashJsonModel(ADJUSTMENT_SCHEMA, { timeoutMs: ADJUST_TIMEOUT_MS, thinking: 'low' })!;
    const result = await model.generateContent(adjustmentPrompt(ask.recipe, ask.line, ask.substitute));
    const adjustment = normaliseAdjustment(JSON.parse(result.response.text()), ask.recipe, ask.line, ask.substitute);
    rememberAnswer(ask.key, adjustment);
    res.json(adjustment);
  } catch (err) {
    console.error('AI Adjust Error:', err);
    aiFailure(res, err, 'Failed to adjust the recipe.');
  }
});

export default router;
