# Muhammad Awais — portfolio

A responsive React and TypeScript site built with Vite and Tailwind CSS v4. Fonts and artwork are served locally. No API keys or external services are required.

## Development

Use Node.js 24 and npm. Run these commands from the repository root.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts Vite on port 5173.
- `npm run build` type-checks the project and builds the static site into `dist/`.
- `npm test` runs Playwright against that build on port 4173. Run the build again after edits. The tests use system Chromium at `/usr/bin/chromium` when available. Otherwise install the browser with `npx playwright install chromium`.
- `npm run preview` serves the most recent production build locally.

## Content

Edit projects, roles and email in `src/data.ts`. The introduction, social links and skills are in `src/main.tsx`. The project illustrations in `src/ProjectArt.tsx` use sample data. The generated avatar is in `public/developer.webp`. Keep the public CV at `public/Muhammad-Awais-CV.pdf` free of private contact details.
