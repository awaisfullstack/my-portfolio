# Muhammad Awais — portfolio

A responsive React and TypeScript site built with Vite and Tailwind CSS v4. Fonts and artwork are served locally. No API keys or external services are required.

## Development

Use Node.js 24 and npm. Run these commands from the repository root.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts Vite on port 5173.
- `npm run build` type-checks the project and builds the static site into `dist/`.
- `npm test` runs Playwright against that build on port 4173. Run the build again after edits. The tests use system Chromium at `/usr/bin/chromium` when available. Otherwise install the browser with `npx playwright install chromium`.
- `npm run preview` serves the most recent production build locally.

## Styling

Edit Tailwind utilities in the React components. Shared button, layout, tag and gallery classes live in `src/ui.ts`. The Tailwind theme, font, global defaults and motion settings live in `src/styles.css`.

## Content

All portfolio sections share one page. The previous Skills, Certificates and Contact URLs redirect to their section anchors. Deploy the entire `dist/` directory at the site root. The contact form opens a draft in the visitor’s default email app.

- Edit the skills and certificate lists in `src/Sections.tsx` and the project entries, roles and email in `src/data.ts`.
- To replace a sample project, update its name, subtitle, summary, highlights and stack. Remove `sample: true` when it represents real work.
- Replace `...preview('id')` with `images: ['/projects/first.png', '/projects/second.png'], video: '/projects/demo.mp4'`. Put files under `public/projects/`. Alternatively keep the helper and replace the files using the same names. Images use a 5:3 aspect ratio.
- Add `url: 'https://your-project.example'` for a live project link. Until then the link opens a local demo with sample media.
- The generated avatar is in `public/developer.webp`. Keep the public CV at `public/Muhammad-Awais-CV.pdf` free of private contact details.
- Certificate details live in the `certificates` array in `src/Sections.tsx`. The images in `public/credentials/` are labeled sample previews. To use real photos, place the files in that directory and change each `image` path to match (for example, `/credentials/azure.jpg`). Check that each image is safe to share publicly.
