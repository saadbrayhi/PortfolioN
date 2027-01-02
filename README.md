# Saad Al Brayhi — Software Engineer

[saadbrayhi.me](https://saadbrayhi.me) built with Next.js App Router, React and TypeScript. The site exports static HTML, CSS and JavaScript with no backend or environment variables.

## Development

Use Node.js 24 and npm. Run `npm ci` and `npm run dev`. On Windows PowerShell, use `npm.cmd ci` and `npm.cmd run dev`. Open http://localhost:3000. Edit featured projects, roles, skills and education in `app/data.ts`, page sections in `app/page.tsx` and styles in `app/style.css`. Role dates use `YYYY-MM`; the years of experience and the copyright year are calculated from the current date.

Run `npm run lint`, `npm run typecheck` and `npm run build`. To verify the exported site run `python3 -m http.server 8080 -d out`. Test mobile navigation and Escape, project links, SB replay and reduced motion.

## Cloudflare Pages

Keep the existing Pages project and GitHub connection. Set the production branch to `main`, build command to `npm run build`, output directory to `out` and root to the repository root. Use Node 24. Save these settings before deploying the migration. Pushes to main trigger production builds when automatic deployments are enabled.

## Artwork and credits

The infinity ribbon in `app/monogram.worker.js` forms the SB monogram in a dedicated worker using OffscreenCanvas and WebGL 2. The page serves a responsive still image until the first rendered frame is ready. The still image remains visible with reduced motion or when worker rendering is unavailable. Click or tap the animated monogram, or focus it and press Enter or Space to replay.

Self-hosted Manrope (OFL), Lucide icons (ISC) and technology marks from Simple Icons. License files are in public/assets. Project artwork uses Pathly destination imagery and NASA GIBS imagery from EarthPulse (February 15, 2026).
