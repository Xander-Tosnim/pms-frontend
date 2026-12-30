# Import Minecraft font as Tailwind utility (Tailwind v4 / Next.js)

## Goal
Register `public/minecraft-font/MinecraftRegular-Bmg3.otf` as a custom font and expose it as a Tailwind CSS class (e.g. `font-minecraft`) using the existing Tailwind v4 CSS-first setup in `src/app/globals.css:1`.

## Context (observed)
- `src/app/globals.css:1` uses `@import "tailwindcss";` and `@theme inline { ... }` to define theme tokens like `--font-sans`/`--font-mono` (Tailwind v4, no `tailwind.config.*` found).
- Requested font file: `public/minecraft-font/MinecraftRegular-Bmg3.otf` (served at `/minecraft-font/MinecraftRegular-Bmg3.otf` in Next.js).
- Planning agent must not edit source files; implementation to be done by an implementation-capable agent.

## Implementation steps
1. **Verify asset**: Confirm `public/minecraft-font/MinecraftRegular-Bmg3.otf` exists and is committed/available at runtime. If the path/filename differs, update the URL accordingly.
2. **Declare `@font-face` in `src/app/globals.css`** (near the top, after `@import "tailwindcss";` or before theme usage):
   - `font-family: "Minecraft";` (choose a stable internal name)
   - `src: url("/minecraft-font/MinecraftRegular-Bmg3.otf") format("opentype");`
   - `font-weight: 400; font-style: normal; font-display: swap;` (adjust if other weights/styles are added later)
3. **Expose as Tailwind font utility via theme token** in the existing `@theme inline` block:
   - Add `--font-minecraft: "Minecraft", ui-sans-serif, system-ui, sans-serif;` (include sensible fallbacks).
   - In Tailwind v4, a `--font-*` theme variable generates a corresponding `font-*` utility, so this yields `font-minecraft`.
4. **(Optional, only if desired globally)** Apply `font-minecraft` by changing `body { font-family: ... }` in `globals.css:22` or by adding the `font-minecraft` class on the root layout element (e.g. `<body>` in `src/app/layout.*`). Skip if the font should only be used opt-in via the class.
5. **Use in components**: Apply `className="font-minecraft"` where needed.

## Decisions / assumptions
- **Class name**: `font-minecraft` (from `--font-minecraft`). If you prefer a different class (e.g. `font-pixel`), rename the CSS variable to `--font-pixel` instead. Recommend: `font-minecraft` for clarity.
- **Scope**: opt-in utility class, not a global body font, unless explicitly requested.
- **Format**: `opentype` for `.otf`. If a `.woff2` is added later, prefer it first in `src` for smaller payload.

## Risks / edge cases
- Incorrect path or missing file causes the font not to load (falls back silently); verify network/asset path.
- `.otf` is larger than `.woff2`; consider adding a woff2 variant later for performance.
- If multiple weights/styles exist, each needs its own `@font-face` block with correct `font-weight`/`font-style`.

## Validation
- Run the app (`npm run dev` / project dev script) and confirm the font loads (DevTools Network: 200 for the `.otf`, and Computed `font-family` shows "Minecraft" on an element with `font-minecraft`).
- Run project lint/typecheck/build commands as defined in the repo (check `package.json`/README) to ensure no CSS/build regressions.

## Out of scope
- Converting the font to other formats, licensing review, or applying the font globally unless requested.
