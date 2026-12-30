# Contributing to Calco

Thanks for helping. Bug reports, ideas and pull requests are welcome, in English or Spanish.

## Run it locally

You need Node 24 or later.

```sh
git clone https://github.com/leofdezzz/calco
cd calco
npm install
npm run dev
```

Before opening a pull request:

```sh
npm test
npm run build
```

The optional TONE3000 key (`.env.example`) is not needed to work on the app.

## Where the code is

| Path | What it does |
| --- | --- |
| `src/ui/` | Screens and controls (Preact) |
| `src/store.ts` | State, and the actions of the interface |
| `src/i18n.ts` | Every text, in English and Spanish side by side |
| `src/dsp/` | Separation, tone features, matching, delay detection, WAV and zip writing |
| `src/workers/` | Separation and analysis off the main thread |
| `src/share.ts` | Sounds shared by link |
| `test/` | Vitest tests |
| `scripts/` | Building the reference prints and the evaluation |

## Guidelines

- Every user-facing text goes in `src/i18n.ts`, in English and Spanish.
- Keep the app private by design: audio is processed in the browser and never uploaded.
- Respect third-party material: see [THIRD_PARTY.md](THIRD_PARTY.md). Do not add captures, impulse responses or audio whose licence does not allow it.
- For anything bigger than a fix, open an issue first so we agree on the approach.

## Good places to start

Look for issues labelled [`good first issue`](https://github.com/leofdezzz/calco/labels/good%20first%20issue). If you want to work on one, leave a comment and I will answer.

## Reports that help a lot

- Firefox and Safari: what works and what does not.
- Songs where you know the real gear and Calco gets it wrong.
- Sounds for the library, with the "Add a sound to the library" template.
