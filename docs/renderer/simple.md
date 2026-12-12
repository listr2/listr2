---
title: Simple Renderer
order: 20
tag:
  - basic
category:
  - renderer
---

# {{ $frontmatter.title }}

_SimpleRenderer_ logs each change of a task on its own line instead of updating the terminal, so it works in environments without a TTY.

<!-- more -->

_SimpleRenderer_ needs a terminal with `vt100` compatibility only for prompts.

![SimpleRenderer demo](../../examples/renderer-simple.gif)

<Caption>

_SimpleRenderer_ output with the `timer` and `timestamp` presets enabled.

</Caption>

## Defaults

Each line starts with the icon of its level and shows the title of the task. Output, retries, failures, and pauses follow the title in brackets, and subtasks log the same way as their parent.

![SimpleRenderer with its default options](../../examples/screenshots/simple-defaults.png)

<Caption>

A task that changes its title, and a task that waits before its retry, with the default options.

</Caption>

## Visual Options

Each option below changes the same two tasks. Each screenshot comes from [`renderer-cases.example.ts`](https://github.com/listr2/listr2/tree/master/examples/renderer-cases.example.ts).

### `timer`

`timer: PRESET_TIMER` adds the duration of each finished task. Set it in the renderer task options to show the duration of only that task.

```typescript
new Listr(tasks, { renderer: 'simple', rendererOptions: { timer: PRESET_TIMER } })
```

![simple renderer with the timer preset](../../examples/screenshots/simple-timer.png)

<Caption>

The duration of each task after it completes, with `timer: PRESET_TIMER`.

</Caption>

### `timestamp`

`timestamp: PRESET_TIMESTAMP` adds the time of each line in front of it.

```typescript
new Listr(tasks, { renderer: 'simple', rendererOptions: { timestamp: PRESET_TIMESTAMP } })
```

![simple renderer with the timestamp preset](../../examples/screenshots/simple-timestamp.png)

<Caption>

The time of each line, with `timestamp: PRESET_TIMESTAMP`.

</Caption>

### `pausedTimer`

`pausedTimer` formats how long a task waits before its retry, which the `PAUSED` line shows by default. Pass a preset with `condition: false` to hide it. See [Retry](../task/retry.md) for the delay between the attempts.

### `icon` and `color`

`icon` and `color` replace the icon and the color of any `ListrLogLevels` level. See [Logger](./logger.md#style) for every level and style.

```typescript
new Listr(tasks, {
  renderer: 'simple',
  rendererOptions: {
    icon: { [ListrLogLevels.COMPLETED]: '✓', [ListrLogLevels.STARTED]: '▶' },
    color: { [ListrLogLevels.COMPLETED]: color.cyan }
  }
})
```

![simple renderer with custom icons and colors](../../examples/screenshots/simple-icons.png)

<Caption>

Custom icons for `STARTED` and `COMPLETED`, and a cyan `COMPLETED`.

</Caption>


## Renderer Options

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListSimpleRendererOptions.md -->

:::

</llm-exclude>

## Renderer Task Options

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListSimpleRendererTaskOptions.md -->

:::

</llm-exclude>
