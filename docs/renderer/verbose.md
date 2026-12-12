---
title: Verbose Renderer
order: 30
tag:
  - basic
category:
  - renderer
---

# {{ $frontmatter.title }}

_VerboseRenderer_ logs each event of a task on its own line with the name of its level, like a logger, and works in environments without a TTY.

<!-- more -->

![VerboseRenderer demo](../../examples/renderer-verbose.gif)

<Caption>

_VerboseRenderer_ output with `timer`, `timestamp`, and `logTitleChange` enabled.

</Caption>

## Defaults

Each line starts with its level in brackets, such as `[STARTED]` or `[COMPLETED]`, and shows the title of the task. A failure logs its error message, and a retry or a pause adds its count or its time in brackets after the title.

![VerboseRenderer with its default options](../../examples/screenshots/verbose-defaults.png)

<Caption>

A task that changes its title, and a task that waits before its retry, with the default options.

</Caption>

## Visual Options

Each option below changes the same two tasks. Each screenshot comes from [`renderer-cases.example.ts`](https://github.com/listr2/listr2/tree/master/examples/renderer-cases.example.ts).

### `timer`

`timer: PRESET_TIMER` adds the duration of each finished task. Set it in the renderer task options to show the duration of only that task.

```typescript
new Listr(tasks, { renderer: 'verbose', rendererOptions: { timer: PRESET_TIMER } })
```

![verbose renderer with the timer preset](../../examples/screenshots/verbose-timer.png)

<Caption>

The duration of each task after it completes, with `timer: PRESET_TIMER`.

</Caption>

### `timestamp`

`timestamp: PRESET_TIMESTAMP` adds the time of each line in front of it.

```typescript
new Listr(tasks, { renderer: 'verbose', rendererOptions: { timestamp: PRESET_TIMESTAMP } })
```

![verbose renderer with the timestamp preset](../../examples/screenshots/verbose-timestamp.png)

<Caption>

The time of each line, with `timestamp: PRESET_TIMESTAMP`.

</Caption>

### `pausedTimer`

`pausedTimer` formats how long a task waits before its retry, which the `PAUSED` line shows by default. Pass a preset with `condition: false` to hide it. See [Retry](../task/retry.md) for the delay between the attempts.

### `logTitleChange`

`logTitleChange: true` logs a `TITLE` line each time a task changes its title, which includes resetting it before a retry.

```typescript
new Listr(tasks, { renderer: 'verbose', rendererOptions: { logTitleChange: true } })
```

![verbose renderer with logTitleChange](../../examples/screenshots/verbose-title-change.png)

<Caption>

`TITLE` lines for the new title of the first task and for the reset title before the retry.

</Caption>

### `color`

`color` replaces the color of any `ListrLogLevels` level. _VerboseRenderer_ shows the name of each level instead of an icon. See [Logger](./logger.md#style) for every level and style.

```typescript
new Listr(tasks, { renderer: 'verbose', rendererOptions: { color: { [ListrLogLevels.COMPLETED]: color.cyan } } })
```

![verbose renderer with a custom color](../../examples/screenshots/verbose-color.png)

<Caption>

A cyan `COMPLETED` level with `color`.

</Caption>

## Renderer Options

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListVerboseRendererOptions.md -->

:::

</llm-exclude>

## Renderer Task Options

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListVerboseRendererTaskOptions.md -->

:::

</llm-exclude>
