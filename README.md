# Riyan Ahmad's Portfolio

Personal portfolio for Riyan Ahmad, a backend engineer working on broadcast and media systems.

[Live portfolio](https://dexterrxx31.github.io/portfolio/)

The site includes an interactive terminal, an optional Linux-style boot sequence, a WebGL globe, persistent light and dark themes, a photo gallery, and a Web3Forms contact form. The cursor, scroll indicator, and robot cat respond to pointer or scroll activity.

## Develop

```bash
npm ci
npm run dev
npm run build
npm run preview
```

The browser tests exercise the production build.

```bash
npx playwright install chromium --only-shell
npm test
```

## Edit content

- Update projects, experience, skills, hobbies, and photos in `src/data/`.
- Replace the profile photo at `public/profile.png`.
- Add gallery images using the steps in [the photo guide](public/photos/README.md).
- Update the Google Drive resume download link in `src/data/profile.ts`.
- Edit the [showrunner case study](showrunner/index.html) and its media under `public/showrunner/`.

## Deploy

Pushes to `master` trigger the [GitHub Pages workflow](.github/workflows/deploy.yml). It builds the site, runs the Chromium suite, and publishes `dist/` after the checks pass.
