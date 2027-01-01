# Saad Al Brayhi — Software Engineer

[Portfolio](https://saad-portfolio-2vt.pages.dev/) built with Next.js App Router, React and TypeScript. The site exports static HTML, CSS and JavaScript with no backend or environment variables.

## Development

Use Node.js 24 and npm. Run `npm ci` and `npm run dev`. Open http://localhost:3000. Edit featured projects and roles in `app/data.ts`, page sections in `app/page.tsx` and styles in `app/style.css`.

Run `npm run typecheck` and `npm run build`. To verify the exported site run `python3 -m http.server 8080 -d out`. Test mobile navigation and Escape, project links, More projects, sculpture controls and reduced motion.

## Cloudflare Pages

Keep the existing Pages project and GitHub connection. Set the production branch to `main`, build command to `npm run build`, output directory to `out` and root to the repository root. Use Node 24. Save these settings before deploying the migration. Pushes to main trigger production builds when automatic deployments are enabled.

## Artwork and credits

The original WebGL infinity ribbon in `app/monogram.js` forms the SB monogram and falls back to `public/assets/sb.webp`. Use the arrows to switch artwork. The interactive knot in `app/figure.tsx` uses projected circular cross-sections drawn on Canvas. The static fallback is in `public/assets/knot.webp`. Reduced motion shows a still image.

Self-hosted Manrope (OFL), Lucide icons (ISC) and technology marks from Simple Icons. License files are in public/assets. Project artwork uses Pathly destination imagery and NASA GIBS imagery from EarthPulse (February 15, 2026).
