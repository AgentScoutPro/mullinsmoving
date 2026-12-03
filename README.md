# Mullins Moving — Website 2.0 homepage (staging)

Staging build of the new mullins-moving.com homepage. Approved pages are rebuilt in Wix at their existing URLs.

- `src/content.ts` holds every line of copy and every link, so the Wix rebuild can copy them verbatim.
- `src/App.tsx` holds the header, sections and footer. Each section is driven by a line from the company ethos.
- `src/styles.css` follows the 2026 Style Guide: Midnight / Vibrant Purple / Deep Royal Blue / Rich Gold / Warm Golden, Chunk Five headings (OFL, `public/fonts`), Museo Sans body with Montserrat as the web fallback.
- `npm run build` prerenders the page to static HTML (`tools/prerender.mjs`) so all text and links are crawlable with JavaScript off.
- Staging carries `noindex`. Remove it only at the Wix rebuild.
- Photos are real Mullins job photos only. Do not add AI-generated imagery.

```bash
npm install
npm run dev
npm run build && npm run preview
```
