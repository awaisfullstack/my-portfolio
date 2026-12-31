# Muhammad Awais — portfolio

A responsive React and TypeScript site built with Vite and Tailwind CSS v4. Fonts and artwork are served locally. No API keys or external services are required.

## Development

Use Node.js 24 and npm. Run these commands from the repository root.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts Vite on port 5173.
- `npm run typecheck` checks the app, tests and build configuration without creating output.
- `npm run build` type-checks the project and builds the static site into `dist/`.
- `npm test` runs Playwright against that build on port 4173. Run the build again after edits. The tests use system Chromium at `/usr/bin/chromium` when available. Otherwise install the browser with `npx playwright install chromium`.
- `npm run preview` serves the most recent production build locally.

## Code guide

Start in [App.tsx](src/App.tsx). Its `sections` array controls both the page order and the navigation menu. Each component receives its anchor ID from that array. Keep IDs stable so existing links and redirects still work. The entry point in `src/main.tsx` mounts the app and loads the stylesheet.

| What to change | Where to look |
| --- | --- |
| Section markup or introductory copy | [sections](src/sections), one component per section |
| Project cards, dialog, media or standalone demo | [sections/projects](src/sections/projects) |
| Header, footer, shared dialog and headings | [components](src/components) |
| Active navigation link and initial hash scrolling | [useActiveSection.ts](src/hooks/useActiveSection.ts) |
| Project descriptions, stack and media | [projects.ts](src/content/projects.ts) |
| Skills and tech stack icons | [skills.ts](src/content/skills.ts) |
| Certificate details and images | [certificates.ts](src/content/certificates.ts) |
| Job history | [experience.ts](src/content/experience.ts) |
| Social links, email and CV path | [profile.ts](src/content/profile.ts) |

To add a section, create a component in `src/sections` that accepts `{ id }: { id: string }` and renders a `<section id={id}>`. Import it in `App.tsx` and add a row with a unique ID, label and component. Update the section count and navigation checks in [site.spec.ts](tests/site.spec.ts).

## Styling

Edit Tailwind utilities in the React components. Shared button, layout, tag and gallery classes live in `src/ui.ts`. The Tailwind theme, font, global defaults and motion settings live in `src/styles.css`.

### Animations

[Reveal](src/components/Reveal.tsx) uses React Intersection Observer to trigger a Motion entrance once per mount. Use `<Reveal as="article" delay={0.06}>` for a card. The delay is in seconds. The component renders a div by default. Keep the observed element in the normal page layout so it can enter the viewport.

[main.tsx](src/main.tsx) registers Motion's DOM animation features and respects the device's reduced-motion setting. Import `m` from `motion/react` for interactive elements. The header tracks scroll progress with a motion value, so it can update without rerendering React on each scroll event. [useHeroMotion](src/hooks/useHeroMotion.ts) coordinates the hero with a scoped GSAP timeline. The final argument of each `.from()` call sets its start time in seconds. The `data-depth` values control how far individual decorations follow the pointer. Tailwind handles their idle floating and Motion handles the [project preview](src/sections/projects/ProjectArt.tsx) springs, gallery slides and experience progress line. Run `npm run build && npm test` to check both motion preferences.

### Light and dark modes

The script in `index.html` reads the saved `portfolio-theme` preference before the first paint. If no preference is saved, it uses the operating system setting. [ThemeToggle](src/components/ThemeToggle.tsx) updates the root `dark` class and saves the choice when storage is available.

Use `bg-page`, `bg-surface`, `text-ink`, `text-muted`, `border-line` and `text-brand` for new components. These utilities follow the palette in `src/styles.css`. Use `bg-action` for blue buttons with white labels and `dark:` for component-specific overrides.

## Content

All portfolio sections share one page. The previous Skills, Certificates and Contact URLs redirect to their section anchors. Deploy the entire `dist/` directory at the site root. The contact form opens a draft in the visitor’s default email app.

- Use `exploring: true` for skills you are learning and `featured: true` for a full-width certificate card. These flags stay with their entries when you reorder them.
- To replace a sample project, update its name, subtitle, summary, highlights and stack. Remove `sample: true` when it represents real work.
- Use a unique project ID. The first image is the cover. For custom filenames, replace `...preview('my-app')` with `id: 'my-app', images: ['/projects/first.png', '/projects/second.png'], video: '/projects/demo.mp4'`. Put files under `public/projects/`. Alternatively keep the helper and replace the files using the same names. Images use a 5:3 aspect ratio.
- Add `url: 'https://your-project.example'` for a live project link. Until then the link opens a local demo with sample media.
- The generated avatar is in `public/developer.webp`. Keep the public CV at `public/Muhammad-Awais-CV.pdf` free of private contact details.
- The images in `public/credentials/` are labeled sample previews. To use real photos, place the files in that directory and change each `image` path to match (for example, `/credentials/azure.jpg`). Check that each image is safe to share publicly.
