# InterviewX · Practice studio

InterviewX is a bilingual React demo for practicing text interviews. Choose a category, answer two questions, and review simulated feedback. The demo runs entirely in the browser. Profiles, preferences, drafts, and history are stored under the reference demo's `ix-demo-v1` localStorage key.

## Development

Use Node.js 24 and npm. From the repository root, run:

```sh
cd app
npm ci
npm run dev
```

Open `http://localhost:5173/simple-cicd/`. Thai and dark mode are the defaults. The header switches language or theme.

## Checks and production preview

```sh
npm run lint
npm test
npm run build
npm run preview
```

Open `http://localhost:4173/simple-cicd/` for the production preview. Vitest covers navigation, preferences, draft recovery, answer safety, duplicate submissions, and history filters.

## Source and deployment

`web-example/index.html` is the original InterviewX demo. `site/index.html` is the earlier static CI/CD site. The React implementation lives in `app/src/`. The embedded font assets retain their original licensing in `app/public/font-licenses.txt`.

GitHub Actions installs dependencies, lints, tests, and builds `app/`. Successful runs on `main` upload `app/dist/` and deploy through the `github-pages` environment. Configure the repository's Pages source to **GitHub Actions**. The Vite base path is `/simple-cicd/`.
