# Zenova Website

The official Zenova OS website, built with **Next.js, React 19 and TypeScript**.

## Development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production
```bash
npm run build
npm start
```

## Migration status
The App Router renders the existing semantic page as React elements using html-react-parser, with TypeScript for the application shell. Existing desktop-preview interactions are temporarily retained through app/site-interactions.tsx and public/legacy-site.js so the migration does not remove working behaviour. This compatibility layer is transitional; move the command palette, window manager, app filters, wallpaper gallery and release lookup into focused React components before removing it.

Official assets are served from public/assets. Zenova remains experimental; distinguish verified functionality from planned or untested features.
