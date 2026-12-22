# Sommai Supawong · Developer Portfolio

Developer Portfolio v1.0.0 presents the skills and projects of Sommai Supawong, a Software Engineering student at Nakhon Pathom Rajabhat University.

The React application lives in `app/`. It uses JavaScript, Vite, CSS, Lucide icons, and locally bundled Inter and Noto Sans Thai fonts. The site includes a responsive project and skills grid, system-aware light and dark themes, a mobile menu, and a walkthrough of its GitHub Actions pipeline. The original static page is in `site/`.

## Local development

Use Node.js 24 LTS and npm. From the repository root, run:

```sh
cd app
npm ci
npm run dev
```

Open `http://localhost:5173/simple-cicd/`.

## Quality checks

Run these commands from `app/`:

```sh
npm run lint
npm test
npm run build
npm run preview
```

`npm test` runs Vitest and React Testing Library once. The production build is in `app/dist/`. Open `http://localhost:4173/simple-cicd/` after running the preview command.

## GitHub Actions and Pages

`.github/workflows/ci-cd.yml` runs on pushes to `main`, pull requests targeting `main`, and manual dispatches. CI caches npm downloads using `app/package-lock.json`, installs dependencies with `npm ci`, and runs ESLint, Vitest, and the production build.

For pushes to `main` or manual dispatches on `main`, successful CI uploads `app/dist/` as a GitHub Pages artifact. The dependent CD job deploys it to the `github-pages` environment with Pages write and OIDC permissions.

In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. Once deployed, open [the portfolio](https://sommai-supawong.github.io/simple-cicd/). Vite’s `/simple-cicd/` base matches that project URL. Check the [Actions tab](https://github.com/Sommai-Supawong/simple-cicd/actions) for actual run status.
