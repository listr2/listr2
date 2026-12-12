---
title: Conditional Skip
order: 50
tag:
  - basic
  - flow
category:
  - task
---

# {{ $frontmatter.title }}

Conditional skip is a way of skipping a _Task_ depending on the given context. But the main difference between `enable` and `skip` is `skip` will always render the given task. When the execution time comes, and it turns out that it should be skipped, it will render or mark it as skipped.

<!-- more -->

::: warning

Please pay attention to asynchronous operation while designing a context-enabled task list since it does not wait for any variable in the context.

:::

::: info Example

You can find the related examples [here](https://github.com/listr2/listr2/tree/master/examples/task-skip.example.ts).

:::

## Usage

Skip call can either have or not have a message, therefore it is optional. Having a message combined with the selected renderer and its settings will yield a different output, where skip message could be directly shown.

## Skip inside a _Task_

<<< @../../examples/docs/task/skip/inside.ts{8}

## Skip conditionally defining the _Task_

<<< @../../examples/docs/task/skip/task.ts{8,14}

## Renderer

### _DefaultRenderer_

The default renderer has options where you can change how the skip messages are displayed.

![Comparing collapseSkips true and false](../../examples/screenshots/collapse-skips.png)

<Caption>

By default (`collapseSkips: true`), the skip message replaces the task title. Set `collapseSkips: false` to keep the title and display the skip reason underneath.

</Caption>

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListrDefaultRendererOptions.md{185,233} -->

:::

</llm-exclude>

### _SimpleRenderer_ & _VerboseRenderer_

The non-TTY renderers log a `SKIPPED` entry with the skip reason when a task is skipped; the display options above are specific to the _DefaultRenderer_.

![Skipped subtask with SimpleRenderer](../../examples/screenshots/skip-simple.png)

<Caption>

Skipped subtask output in SimpleRenderer.

</Caption>
