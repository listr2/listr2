---
title: Custom Renderer
order: 50
tag:
  - advanced
  - customization
category:
  - renderer
---

# {{ $frontmatter.title }}

You can create a custom renderer that is fit for your application.

<!-- more -->

## Implement or Extend the Default _Listr_ Renderer

<<< @../../examples/docs/renderer/custom/create-renderer.ts#create

::: info

For Javascript, since you cannot implement `ListrRenderer`, you can extend either the _SilentRenderer_ or `ListrBaseRenderer`.

:::

## Utilizing the _Task_

Take a look at _DefaultRenderer_ since it is implemented this way.

::: details <CodeExampleIcon /> Code Example

<<< @../../packages/listr2/src/renderer/default/renderer.ts

:::

## Utilizing the Events

_Listr_ and its _Task_ fires many events to indicate the task status. _Task_ depending on what is currently done will fire [ListrTaskState](/api/listr2/enumerations/ListrTaskState.html) and [ListrTaskEventType](/api/listr2/enumerations/ListrTaskEventType.html) through [ListrTaskEventManager](/api/listr2/classes/ListrTaskEventManager.html) which you can subscribe to.

Take a look at _SimpleRenderer_ or _VerboseRenderer_ since it is implemented this way.

A renderer that buffers per-task output — as the _DefaultRenderer_ does for its output bar and bottom bar — subscribes to the individual _Task_ through `task.on(...)`, reacting to [`ListrTaskEventType`](/api/listr2/enumerations/ListrTaskEventType.html) events such as `OUTPUT`, `OUTPUT_RESET`, `STATE` and `PROMPT`.

::: details <CodeExampleIcon /> Code Example

<<< @../../packages/listr2/src/renderer/simple/renderer.ts

:::

::: details <CodeExampleIcon /> Code Example

<<< @../../packages/listr2/src/renderer/verbose/renderer.ts

:::

## Using Render Hooks

<Version version="v2.1.0" />

Additional to listening to the events, another singleton hook that comes from the root _Listr_ is `events`. This provides some generic events like [`ListrEventType.SHOULD_REFRESH_RENDER`](/api/listr2/enumerations/ListrEventType.html#should-refresh-render) which can be used to trigger an update on an updating renderer.

These `events` can be the third optional variable of a given renderer while using it is always optional.

```typescript
export class MyAmazingRenderer implements ListrRenderer {
  constructor(
    private readonly tasks: ListrDefaultRendererTask[],
    private readonly options: ListrDefaultRendererOptions,
    private readonly events: ListrEventManager
  ) {}
}
```

These events can be later listened to trigger an update.

```typescript
this.events.on(ListrEventType.SHOULD_REFRESH_RENDER, () => {
  this.update()
})
```

## Validating the Options

<Version version="v12.0.0" />

You can add a static `validate(options)` method to your custom renderer to catch invalid configuration early. When your renderer is selected, _Listr_ calls `validate` with the list's `rendererOptions` and each task's `rendererOptions` before rendering starts. Throw a `ListrValidationError` (as the built-in renderers do) to reject unsupported values.

```typescript
class MyRenderer implements ListrRenderer {
  public static validate(options: MyRendererOptions = {}): void {
    if (options.width !== undefined && !(options.width > 0)) {
      throw new ListrValidationError(`The width option must be greater than 0, but it is ${options.width}.`)
    }
  }
}
```

## Using a Custom Renderer

You can tell Listr to use your custom renderer by setting the `renderer` option in _Listr_ to your custom renderer.

<<< @../../examples/docs/renderer/custom/create-renderer.ts#run
