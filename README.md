# ShobFree Art

A free online design editor that runs entirely in your browser — posters, social posts, stories, YouTube thumbnails, invitations, CVs, business cards, certificates, slides and Bangla greeting cards. No sign-up, no watermark, nothing uploaded: designs are saved only in your own browser (IndexedDB), and you can save a project file to your device.

Live site: https://art.shobfree.com

## What's inside
- **Editor:** text (rich runs, curved text, effects), shapes, images (crop, filters, frames), icons, QR codes, groups, layers, align/distribute, snapping and smart guides, multiple pages, undo/redo, touch gestures. Bangla text shaping works everywhere, including PDF/SVG export (text is outlined with HarfBuzz).
- **Export:** PNG, JPG, WebP, SVG, PDF and print PDF (bleed + crop marks), 1×–4×, transparent backgrounds.
- **Content:** ~30,000 open-licence icons, 147 open-licence fonts (137 Latin + 10 Bangla), 440 original templates (some use CC0/public-domain photos).
- **Site:** static, pre-rendered English + Bangla pages.

## Stack
Astro (static site) · Preact + signals (editor UI) · Fabric.js 7 behind our own engine adapter · pdf-lib · harfbuzzjs · idb · Vitest · Playwright. npm workspaces:

```
packages/schema         document model, commands, engine interface, content formats
packages/engine         canvas engine (Fabric adapter), history, text layout, crop, guides
packages/ui             editor UI
packages/export         PNG/JPG/WebP/SVG/PDF export
packages/storage        IndexedDB designs, versions, assets, project files
packages/assets-client  lazy loaders for fonts, icons, templates
apps/site               Astro site (landing pages, gallery, editor route)
tools/icons, tools/fonts, tools/templates, tools/seo   build pipelines and checks
templates/              template sources (JSON)
data/                   manifests, credits, licence texts
```

## Build
Requires Node 24+ (scripts use built-in TypeScript type stripping) and npm.

```bash
npm install
npx playwright install chromium     # used by the font previews, template thumbnails and OG images
npm run assets                      # icons + fonts (generated into apps/site/public, git-ignored)
node tools/templates/scripts/photos-build.mjs   # template photos (CC0/PD, downloaded from Wikimedia Commons)
npm run build -w @art/tool-templates            # template index + thumbnails
npm run build                       # static site into dist/
npm test                            # unit tests
npm run check                       # SEO / link / budget checks
```

Serve `dist/` with any static file server, e.g. `python3 -m http.server 4321 -d dist`.

## Licences
- Fonts: SIL Open Font License 1.1 — licence texts in `data/licenses/`, credits in `data/fonts-credits.json`.
- Icons: MIT / ISC / Apache-2.0 / CC0 sets (brand logos excluded) — `data/icons-credits.json`, `data/licenses/`.
- Template photos: CC0 / public domain from Wikimedia Commons — `data/photos-credits.json`.
- Templates and illustrations are original work made for this project.
- Third-party libraries keep their own licences (see `package-lock.json`).
- A licence for this project's own code has not been chosen yet.
