# Proof

A cookbook and bake log for home bakers. Each recipe keeps every time you made
it: the date, what you noticed, a rating, photos, and a note for next time.

Your cookbook lives on your device (IndexedDB) and works offline, with no
account. An account is needed only to publish a recipe to the shared cookbook
or to sync between devices.

The client is React, Vite and Tailwind CSS. The server is Node, Express and
MongoDB. The Android app wraps the same client with Capacitor.

## Run it

Needs Node.js 22 or later.

```sh
npm install
npm run dev                            # http://localhost:5173
```

That is enough for your own cookbook. Discover, accounts and publishing need the
server and a MongoDB database:

```sh
npm --prefix server install
cp server/.env.example server/.env     # set MONGO_URI
npm --prefix server start              # http://localhost:3001
```

`server/.env.example` lists the optional keys: Cloudinary for photo hosting,
Gemini for tidying pasted text and reading a photographed page, and Resend for
account email. To give your account the site's tools (backups, moderation),
make it the owner:

```sh
npm --prefix server run make-owner -- --handle=<your handle>
```

## Test

```sh
npm test               # client unit tests (Vitest, against an in-memory IndexedDB)
npm run test:server    # server unit tests
npx tsc -b             # types
npm run lint
npm run test:visual    # Playwright visual baselines
```

## Android

```sh
npm run build:apk      # builds the client, syncs android/ and assembles a debug APK
```

Needs the Android SDK. `npm run icons` redraws the app icons and
`npm run icons:android` the launcher icons and splash screens.

## Where things are

- `src/components`: the screens. `src/components/ui`: the primitives they are built from.
- `src/lib/repo`: the on-device store.
- `server/`: routes, middleware, services and models.
- [DESIGN.md](DESIGN.md): the design system.
- [LAUNCH_PLAN.md](LAUNCH_PLAN.md): accounts, publishing, and what is free and what is paid.
