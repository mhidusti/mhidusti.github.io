# Mohadese Doosti — portfolio

React 18 + TypeScript + Tailwind CSS 3 + Framer Motion + Lucide, bundled with Vite.

```bash
npm install
npm run dev      # development
npm run build    # typecheck + production build
```

## Edit

| What | Where |
| --- | --- |
| all texts, links, skills, stats, projects | `src/data/content.ts` |
| hero video / poster | `public/hero.mp4`, `public/hero-poster.jpg` |
| resume PDF (download button) | put it at `public/resume.pdf` |
| colours / glass / grain | `src/index.css`, `tailwind.config.js` |

## Notes

- Only `transform` and `opacity` are animated. `prefers-reduced-motion` turns the motion off.
- Mouse parallax and the custom cursor only run on desktop with a real mouse.
- `hero.mp4` is the source clip played forward + backward (ping-pong) without audio, so the loop never jumps.
