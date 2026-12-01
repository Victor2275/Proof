# AI Features Setup

Proof uses Google Gemini for three AI features. All require a `GEMINI_API_KEY` in `server/.env`. All three sit behind the AI allowance (`requireAi`).

## Features

### Recipe import (`POST /api/extract`) — no AI
Reads the page's schema.org `Recipe` data (JSON-LD) and maps it to the app's format. It uses no model; it shares the AI allowance because it fetches on the user's behalf.

### Restructure and photograph a page (`POST /api/ai-restructure`, `POST /api/ai-photo`)
Pasted text, the recipe already in the editor ("Tidy up with AI"), or a photographed page, read into the app's format. Both routes use the prompt and schema in `server/services/recipePrompt.ts`:
- `RECIPE_RULES` — seven sections of rules (amounts and units; names, notes and weights; ingredient groups; method steps; method sections; title, description and tags; times and servings), each with 3–5 worked examples. Change the rules there and the examples beside them together.
- `RECIPE_SCHEMA` — the answer's shape, enforced by Gemini's structured output (`responseSchema`). An ingredient's `quantity` may be null and it may carry a `group`.
- `normaliseAiRecipe` — every answer passes through it before the editor sees it. It never trusts the model's shape.

### Substitutions (`POST /api/ai-substitutions`)
Three substitutes for one ingredient, with a ratio and a note.

## Setup

1. Go to [Google AI Studio](https://aistudio.google.com/) and create a free API key.
2. Add to `server/.env`:
   ```
   GEMINI_API_KEY=your_key_here
   ```
3. Use a key from a free-tier project. A key from a prepaid project stops with `402 Payment Required` once its credits run out, on every model.
