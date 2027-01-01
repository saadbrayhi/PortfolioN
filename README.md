# Saad Al Brayhi — Software Engineer

[Portfolio](https://saadbrayhi.me) built with Astro and TypeScript. The site serves static HTML and two small scripts for the navigation and monogram. No backend or environment variables are required.

## Development

Use Node 24 and npm. Run `npm ci`, then `npm run dev` on port 3000. On Windows PowerShell use `npm.cmd`. Edit projects and jobs in `src/data.ts`, the homepage in `src/pages/index.astro` and styles in `src/style.css`. Each study generates a page at `/work/<slug>/` and a sitemap entry.

Run `npm run lint`, `npm run typecheck` and `npm run build`. Serve the export with `python3 -m http.server 8080 -d out`. Test mobile navigation and Escape, the PDF download, case study links, keyboard replay, reduced motion and the layout with JavaScript disabled. Use Lighthouse against the production output for performance checks.

## Hosting

Keep the existing Cloudflare Pages project and GitHub connection. Use the repository root, production branch `main`, Node 24, build command `npm run build` and output directory `out`. The canonical domain is set in `astro.config.mjs`.

## Artwork and content

The SB sculpture uses a polished face and eight stacked cobalt plates. The narrow layout uses four double plates. Each plate follows a staggered path, with a separate masked reflection. The sequence ends after 3.25 seconds. Pointer input changes the perspective. Click or use Enter or Space to replay. The layers are visible without JavaScript or WebGL. The page pauses motion out of view and honors reduced motion.

The downloadable CV is the supplied PDF and includes personal contact details. Project screenshots come from local builds of [EarthPulse](https://github.com/saadbrayhi/Earth-Pulse) and [Pathly](https://github.com/saadbrayhi/Pathly). EarthPulse’s technical details come from the study documentation and analysis report. The Pathly request flow follows the public route, service and repository implementation. Backgrounds use Pathly destination photography and EarthPulse NASA GIBS imagery (February 15, 2026).

Self-hosted Manrope (OFL), Lucide icons (ISC) and social marks from Simple Icons. License files are in public/assets.
