# Dev Atlas

A learning workspace for software developers, starting with JavaScript fundamentals, practical exercises, interview preparation, and learning progress.

## Tech stack

- Next.js App Router and React
- TypeScript (strict mode)
- Tailwind CSS
- ESLint
- npm with the committed lockfile

## Local development

Use Node.js 20.9 or later (a supported LTS release is recommended).

```bash
npm ci --legacy-peer-deps
npm run dev
```

The current starter's ESLint 10 dependency exceeds some lint plugins' declared peer ranges, so the install command temporarily uses `--legacy-peer-deps`. Revisit the dependency versions when those plugins support ESLint 10 or a compatible version can be pinned.

Open http://localhost:3000 in a browser.

## Quality checks

```bash
npm run lint       # ESLint
npm run typecheck  # Generate Next.js route types, then check TypeScript
npm run check      # Run both checks
npm run build      # Production build
```

## Project structure

```text
src/
  app/             # Routes, root layout, global styles
public/            # Static assets
```

As features are added, shared UI will live in `src/components/` and learning modules in `src/features/`. Keep route files focused on composing features rather than storing lesson data.

## Git workflow

- `main`: stable releases
- `dev`: integration branch
- `feature/*`: one focused feature or change per branch, created from `dev`

Start each task from an up-to-date `dev`:

```bash
git switch dev
git pull --ff-only origin dev
git switch -c feature/<task-name>
```

Run checks, commit meaningful changes, push the feature branch, and open a pull request into `dev`. Merge tested releases from `dev` into `main` through a separate pull request.

## Initial roadmap

1. Project setup and checks
2. Shared application layout and navigation
3. JavaScript curriculum and topic roadmap
4. Lessons and interactive exercises
5. Learning progress tracking

## Learning workspace prototype

The initial responsive layout includes three JavaScript lessons, editable code examples, implementation tests, quizzes, a topic search, light/dark themes, and browser-local notes and progress.

Run the educational code-runner unit tests with:

```bash
npm test
```

The playground runs synchronous JavaScript in a fresh browser Web Worker with a two-second timeout. Its script response disables network connections via Content Security Policy; it is intended for trusted personal practice, not an adversarial multi-user sandbox. Do not paste secrets or unknown code. Async exercise support, durable server-side progress, and a full syntax-highlighted editor are future features.
