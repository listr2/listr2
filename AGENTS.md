## Overview

Terminal task list library for Node.js. A pnpm monorepo: `packages/listr2` is the library, and the other packages build on it.

## Stack & Structure

- `packages/listr2/src` imports itself through the `#…` subpath imports in its `package.json`, never relative paths across modules.
- A `Listr` owns its `Task`s; a task that returns `task.newListr()` gets a child `Listr` sharing the parent's events and abort signal.
- `Listr` picks a renderer through `getRenderer()` and calls its static `validate` for the selected renderer only.
- `ProcessOutput` owns stdout and stderr while a renderer draws: it captures writes, draws the live region, and emits `RESIZE` on `events`. Renderers reach it through `ListrLogger`.
- `examples/` run from source through tsx; `docs/` is VitePress, sidebar ordered by frontmatter `order`.

## Conventions

- Conventional commits; `fix`/`feat` cut a release, `refactor`/`docs`/`chore` do not.
- Constants and enums in `src/constants`, event maps in `src/interfaces`, event managers in `src/lib`.
- Class methods, not arrow-function members; bind where a stable reference is needed.
- Comments only for gotchas; no JSDoc on members whose neighbours have none.

## Constraints

- Linux, macOS and Windows are supported: no `/proc`, `ps`, `stty` or environment sniffing in the output layer.
- `beta` is merged with `master`, never rebased: release commits and tags on it must stay reachable.

## Gotchas

- The other packages link to `listr2`'s built `dist/`, so run `pnpm build` before their typecheck, tests or docs.
- Run typecheck and tests one package at a time (`--workspace-concurrency=1`); the parallel scripts run out of memory on small machines.
- `pnpm --filter listr2 test -u` updates snapshots; `-- -u` does not.
