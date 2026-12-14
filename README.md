# Craft icons

60 icons in four styles (outline, bold, duotone, sketch). Each one plays its own sound and moves when clicked. No dependencies, works in any web app.

| File | What it is |
|---|---|
| `craft.js` | The icons, sounds and motion. Sets `window.Craft`. |
| `craft.css` | Button and animation styles. |
| `CraftIcon.jsx` | Ready-made React component. |
| `craft.d.ts` | TypeScript types for `window.Craft`. |
| `svg/` | Every icon as a plain SVG file, for Figma or static use. |
| `demo.html` | Open it in a browser to try everything. |

## Plain HTML (or any framework)

Copy the folder into your project, then:

```html
<link rel="stylesheet" href="/craft-icons/craft.css">
<script src="/craft-icons/craft.js"></script>

<button data-craft-icon="trash" data-craft-style="bold" aria-label="Delete"></button>

<script>Craft.mount();</script>
```

`Craft.mount()` turns every `[data-craft-icon]` into a sound icon. Call it again after you add new ones to the page.

## React (Vite, Next.js, CRA)

Put the folder in `src/craft-icons/`, then:

```jsx
import { CraftIcon } from './craft-icons/CraftIcon.jsx';

<CraftIcon name="heart" variant="duotone" label="Like" onClick={like} />
<CraftIcon name="search" silent />   {/* plain icon, no sound */}
```

Next.js: put `'use client';` at the top of `CraftIcon.jsx`, because it uses the browser's audio.

## Options

- Styles: `outline` (default), `bold`, `duotone`, `sketch`.
- Colour: icons take the text colour. Change the orange with `--craft-duo`, and the cut-out colour in Bold with `--craft-knock` (set it to your background).
- `Craft.muted = true` turns all sounds off (handy for a settings toggle). `Craft.volume = 0.5` makes them quieter.
- People who turn on "reduce motion" hear the sound but the icon stays still.
- Always give a label: the sound is a bonus, not the only signal.

## Icon names

- **Core UI:** home, search, menu, settings, close, add, edit, trash, user, bell, check, lock, refresh, filter, back, chevron-left, chevron-right, chevron-up, chevron-down, eye, zoom-in, zoom-out, sun, moon
- **Files & data:** file, folder, upload, download, chart, calendar, clock, copy, database, calculator
- **Social & comms:** chat, mail, send, share, heart, star, link, phone, mobile, camera
- **Media & audio:** play, pause, stop, skip, mic, volume, mute, headphones, waveform, music
- **Organize:** pin, drawer, library, templates, bookmark, checklist

## Editing icons

`craft.js` is the source. After you change an icon there, run `node build.js` to regenerate `svg/`, `icons.json` (the machine-readable list, with a `version` that changes on every edit) and `llms.txt` (a short guide for AI tools).

## Putting it online (GitHub Pages)

1. Create a public GitHub repo named `craft-icons` and push this folder to it.
2. Repo **Settings → Pages → Deploy from a branch → `main` / root**.
3. Run `node build.js https://wilfredosoriano.github.io/crafticons` once so the index has full links, then push.

To update: edit, run the same `node build.js …` command, commit, push. The site refreshes in about a minute.

For AI tools (Claude, ChatGPT, Cursor): give them `https://wilfredosoriano.github.io/crafticons/llms.txt`. It tells them to read `icons.json` first, so they always see the latest list and link straight to each SVG.
