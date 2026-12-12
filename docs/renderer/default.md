---
title: Default Renderer
order: 10
tag:
  - basic
category:
  - renderer
---

# {{ $frontmatter.title }}

_DefaultRenderer_ is the main renderer of `listr2`.

<!-- more -->

_DefaultRenderer_ is built for `TTY` environments with `vt100` terminal compatibility, updating your task list in place as each _Task_ progresses. It offers extensive customization at the _Listr_, _Subtask_, or _Task_ level, and uses _ProcessOutput_ to keep terminal writes coordinated.

![DefaultRenderer demo](../../examples/renderer-default.gif)

## How Output Updates {#how-the-output-updates}

<Version version="v12.0.0" />

As tasks finish, _DefaultRenderer_ writes them once into your terminal's scrollback while keeping active and pending tasks pinned at the bottom. This lets you scroll back through long runs without flickering or duplicating output, and keeps anything logged with `console.log` cleanly above the running tasks.

::: info Example

Try the long-running example [here](https://github.com/listr2/listr2/tree/master/examples/renderer-default-long.example.ts) to test scrolling, resizing, rollbacks, retries, and tall lists live in your terminal:

```bash
pnpm run --filter @listr2/examples start examples/renderer-default-long.example.ts
```

:::

### When Tasks Are Persisted {#when-tasks-are-persisted}

- **Sequential tasks** persist in the order they run.
- **Concurrent top-level tasks** persist in the order they finish, so fast tasks leave the active area immediately while slower ones stay animated.
- **Subtask groups** stay together until the group finishes, then persist in one block with their subtasks in declaration order. By default (`collapseSubtasks: true`), a finished group collapses to a single line unless a subtask failed, rolled back, or was cancelled. Set `collapseSubtasks: false` to keep subtasks expanded.
- **Retrying or rolling-back tasks** stay in the active area until they settle.
- **`clearOutput: true`** keeps the whole list in the active area and clears it when the run succeeds.

![Concurrent tasks persisting as they finish](../../examples/screenshots/concurrent.gif)

<Caption>

A concurrent list where each task persists to scrollback as soon as it finishes.

</Caption>

![An expanded subtask group running from start to finish](../../examples/screenshots/group.gif)

<Caption>

A subtask group with `collapseSubtasks: false` staying expanded once finished.

</Caption>

Anything written to `process.stdout` or `process.stderr` while tasks run is printed above the active task list as it arrives. See _ProcessOutput_ for how output capture works.

### Long Task Lists {#taller-than-the-terminal}

When the active task list grows taller than your terminal window, _DefaultRenderer_ automatically folds extra rows so the tasks currently running stay on screen:

- Completed subtasks inside an open group fold into a green `↑ N` summary line.
- Waiting tasks (and overflow running tasks when too many run at once) fold into a dimmed `… N` summary line.

Every task still prints in full once it finishes. On terminals without Unicode support, `↑` and `…` fall back to `^` and `+`. You can customize both through the `icon` and `color` options using `ListrDefaultRendererLogLevels.SUMMARY_COMPLETED` and `ListrDefaultRendererLogLevels.SUMMARY_WAITING`.

![Tall task list showing folded completed and waiting tasks](../../examples/screenshots/summary.png)

<Caption>

A list taller than a 12-row terminal, folding completed subtasks (`↑ N`) and waiting tasks (`… N`) while running.

</Caption>

![Tall task list running from start to end](../../examples/screenshots/summary.gif)

<Caption>

The same tall list running to completion and persisting every task.

</Caption>

### Indentation Guides {#markindentation}

Set `markIndentation: true` to draw a bracket around expanded subtask groups, making deep hierarchies easier to scan at a glance.

```typescript
const tasks = new Listr(myTasks, {
  rendererOptions: {
    markIndentation: true
  }
})
```

![Subtask group with indentation guides enabled](../../examples/screenshots/bracket.gif)

<Caption>

An expanded group with `markIndentation: true` from start to finish.

</Caption>

![Nested subtask groups with indentation guides](../../examples/screenshots/bracket-nested.png)

<Caption>

Nested groups draw one bracket per level.

</Caption>

Tasks without a title, or runs with `indentation: 0`, do not draw brackets. On terminals without Unicode support, `┌`, `│`, and `└` fall back to `.`, `|`, and `` ` ``. You can customize the characters and colors via `ListrDefaultRendererLogLevels.INDENTATION_GUIDE_START`, `INDENTATION_GUIDE`, and `INDENTATION_GUIDE_END`.

![Indentation guides on a terminal without Unicode](../../examples/screenshots/ascii.png)

<Caption>

ASCII fallback glyphs on a terminal without Unicode support.

</Caption>

## Visual Options

Here is how the main layout and styling options look in practice. Each screenshot comes from [`renderer-cases.example.ts`](https://github.com/listr2/listr2/tree/master/examples/renderer-cases.example.ts).

- For subtask collapsing, see [Subtasks](../task/subtasks.md#defaultrenderer).
- For error, skip, retry, and output bar display options, see [Error Handling](../task/error-handling.md#defaultrenderer), [Conditional Skip](../task/skip.md#defaultrenderer), [Retry](../task/retry.md#defaultrenderer), and [Output](../task/output.md#defaultrenderer).

### `showSubtasks`

Set `showSubtasks: false` to hide subtasks even while they are running.

![Task with showSubtasks set to false](../../examples/screenshots/show-subtasks.png)

<Caption>

Subtasks stay hidden while the parent task runs when `showSubtasks: false`.

</Caption>

### `formatOutput`

Long titles and output lines wrap onto the next line by default (`'wrap'`). Set `formatOutput: 'truncate'` to clip them to the terminal width instead.

![Long title truncated with formatOutput set to truncate](../../examples/screenshots/truncate.png)

<Caption>

A line wider than the terminal clipped with `formatOutput: 'truncate'`.

</Caption>

### `indentation`

Controls how many spaces each subtask level is indented (defaults to `2`).

![Nested groups with indentation set to 4](../../examples/screenshots/indentation.png)

<Caption>

Nested groups rendered with `indentation: 4`.

</Caption>

### `icon` and `color`

Override any task state icon or color through `ListrDefaultRendererLogLevels`. See _ListrLogger_ for full styling options.

![Subtask group with custom bracket and completion icons](../../examples/screenshots/icons.png)

<Caption>

Customizing `INDENTATION_GUIDE_START`, `INDENTATION_GUIDE_END`, and `COMPLETED` icons with `markIndentation: true`.

</Caption>

::: details Terminal Quirks & Known Limits

- **Child processes with `stdio: 'inherit'`:** Inherited stdio bypasses Node's streams and writes straight over the live list. Pipe child output through [`task.stdout()`](../task/output.md) instead.
- **Typing while tasks run:** Keystrokes echo to the terminal, and pressing `Enter` advances the cursor, which can leave a duplicate copy of the active list in scrollback.
- **Resizing the terminal:** Shrinking the height can leave scrolled rows in scrollback, and narrowing terminals that truncate instead of reflowing (such as `xterm`, `urxvt`, `st`, GNU `screen`, or the Linux console) can clip a row above the list.
- **Suspending with `Ctrl+Z`:** Suspending leaves a snapshot of the running tasks above the shell prompt; resuming redraws the active list underneath.
- **Multiplexers reporting extra rows:** If a multiplexer or remote session reports more rows than it displays, scrollback can accumulate extra redraws while running; the final output remains intact.
- **Late subtask updates:** Once a subtask group finishes and persists, any subtask that keeps mutating afterwards (for example under `exitOnError: false`) keeps the state it had when persisted.

:::

## Renderer Options

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListrDefaultRendererOptions.md -->

:::

</llm-exclude>

## Renderer Task Options

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListrDefaultRendererTaskOptions.md -->

:::

</llm-exclude>
