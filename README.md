# Kirant

A recreation of https://kirant.webxnepal.com/ for a technical assessment.
Next.js 16, TypeScript, Tailwind 4, GSAP (pinned and scrubbed scenes), Motion (soft transitions), Lenis, React Three Fiber.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

The intro shows once every 12 hours. To replay it, clear the site's cookies and local storage.

- `src/app`: routes
- `src/components/<page>`: sections, with shared pieces in `layout` and `ui`
- `src/data`: copy, prices, menu floor plan and 3D keyframes
- `SITE_SPEC.md`: every measured value, the original's quirks that were kept on purpose, and what was verified

Images, video, audio, fonts and the 3D model belong to the original site. The forms are simulated, as on the original.
