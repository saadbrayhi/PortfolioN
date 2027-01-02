# Saad Al Brayhi — Software Engineer

[saadbrayhi.me](https://saadbrayhi.me) built with Next.js App Router, React and TypeScript. The site exports static HTML, CSS and JavaScript with no backend or environment variables.

## Development

Use Node.js 24 and npm. Run `npm ci` and `npm run dev`. On Windows PowerShell, use `npm.cmd ci` and `npm.cmd run dev`. Open http://localhost:3000. Edit featured projects, roles, skills and education in `app/data.ts`, page sections in `app/page.tsx` and styles in `app/style.css`. Role dates use `YYYY-MM`; the years of experience and the copyright year are calculated from the current date. The downloadable CV is `public/assets/Saad-Al-Brayhi-CV.pdf`; leave private details such as a phone number out of it.

Run `npm run lint`, `npm run typecheck` and `npm run build`. To verify the exported site run `python3 -m http.server 8080 -d out`. Test mobile navigation and Escape, project links, SB replay and reduced motion.

## Deployment

Vercel builds the site and Cloudflare manages the DNS for saadbrayhi.me.

| Site       | Branch       | Address                    |
| ---------- | ------------ | -------------------------- |
| Test       | `improvePRC` | https://test.saadbrayhi.me |
| Production | `main`       | https://saadbrayhi.me      |

Push changes to `improvePRC` and review them on the test site. Once everything is approved, merge `improvePRC` into `main` to update production. Test builds are marked `noindex` so search engines only list production.

## Artwork and credits

The infinity ribbon in `app/monogram.worker.js` forms the SB monogram in a dedicated worker using OffscreenCanvas and WebGL 2. The page serves a responsive still image until the first rendered frame is ready. The still image remains visible with reduced motion or when worker rendering is unavailable. Click or tap the animated monogram, or focus it and press Enter or Space to replay.

Self-hosted Manrope (OFL), Lucide icons (ISC) and technology marks from Simple Icons. License files are in public/assets. Project previews are screenshots of EarthPulse, Pathly and SkillTrade.
