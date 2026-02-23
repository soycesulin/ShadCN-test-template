# Next.js + Tailwind + shadcn-style Template

Single-page app shell (sidebar + top nav + content) intended for designers to quickly iterate on components and styling.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Where designers should start

- `app/globals.css`: **global theme tokens** (colors, radius) and base styles.
- `components/app-shell.tsx`: **layout + navigation** styling and spacing.
- `components/ui/*`: **component primitives** (Button/Card/Input/Badge/Separator).
- `app/page.tsx`: the single page that demonstrates components and spacing.

