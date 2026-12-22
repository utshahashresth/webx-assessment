# Kirant

Homepage with preloader, recreated from https://kirant.webxnepal.com/ for a technical assessment.
Next.js 16, TypeScript, Tailwind 4, GSAP (pinned and scrubbed scenes), Motion (soft transitions), Lenis.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

The preloader shows once every 12 hours. To replay it, clear the site's cookies and local storage.

- `src/app`: the home route
- `src/components/home`: homepage sections; `layout` holds the preloader, navbar and footer; `ui` holds shared pieces
- `src/data`: copy and the preloader's asset lists

Images, video, audio and fonts belong to the original site. The booking form is simulated, as on the original.
