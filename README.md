# Shri Engineering – Marketing Site

Single-page React + Vite build for Shri Engineering’s home page with Tailwind CSS styling and Netlify-friendly form handling.

## Tech stack

- React 19 with React Router for future multi-page expansion
- Tailwind CSS with a custom Shri Engineering color + typography scale
- Netlify-ready form setup (`data-netlify`, honeypot fields and `_redirects`)

## Available scripts

```bash
npm install      # install dependencies
npm run dev      # start Vite dev server
npm run build    # production build (outputs to /dist)
npm run preview  # preview the production build
```

## Deployment

1. Run `npm run build`
2. Deploy the `dist/` folder to Netlify (or connect repository for automatic builds)
3. Ensure `public/_redirects` stays in the published output for SPA routing
