---
title: Simple Renderer
order: 20
tag:
  - basic
category:
  - renderer
---

# {{ $frontmatter.title }}

_SimpleRenderer_ is an alternative to _DefaultRenderer_, which does not directly update the terminal but works more in a logger-like manner.

<!-- more -->

_SimpleRenderer_ still requires `vt100` terminal compatibility if you are using prompts, but can work in `non-TTY` environments other than that.

![SimpleRenderer demo](../../examples/renderer-simple.gif)

_SimpleRenderer output with the `timer` and `timestamp` presets enabled._

## Renderer Options

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListrSimpleRendererOptions.md -->

:::

</llm-exclude>

## Renderer Task Options

<llm-exclude>

::: details

<!-- @include: ../api/listr2/interfaces/ListrSimpleRendererTaskOptions.md -->

:::

</llm-exclude>
