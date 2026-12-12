---
title: Progress
order: 35
tag:
  - basic
  - visual
category:
  - task
---

# {{ $frontmatter.title }}

_Task_ can show progress bars for long-running work, with an estimate of the time left.

<!-- more -->

::: info Example

You can find the related examples [here](https://github.com/listr2/listr2/tree/master/examples/task-progress.example.ts).

:::

## Usage

`task.progress()` adds a bar to the _Task_ and returns it. A _Task_ can have more than one bar, and fills every bar when it completes.

```typescript
new Listr(
  [
    {
      title: 'Downloading assets',
      task: async (_, task): Promise<void> => {
        const bar = task.progress({ title: 'images', total: files.length })
        const fonts = task.progress({ title: 'fonts', total: 25 })

        for (const file of files) {
          await download(file)
          bar.increment()
        }

        fonts.update(12)
      }
    }
  ]
)
```

![Progress bars under the output of a task](../../examples/screenshots/progress.png)

- `increment(step = 1)` adds to the current value, and `update(current)` sets it.
- `total` can change while the task runs. Without a `total`, the bar shows only the current count.
- `width` sets how many cells the bar takes, 40 by default. `Infinity` fills the rest of the line, and a narrow terminal shrinks the bar down to 10 cells.
- `done()` fills the bar. A failed _Task_ keeps its bars where they stopped.
- Creating a bar throws a `ListrValidationError` when `total` is negative or not finite.

## Estimate

The bar estimates the time left from the rate of its updates in the last 10 seconds. It shows no estimate without a `total`, in the first second, or after 10 seconds without an update.

A _Task_ that knows the time left better, such as a download that reads the speed from the server, passes it in milliseconds:

```typescript
bar.update(bytes, { eta: 12_000 })
```

## Renderers

_DefaultRenderer_ draws the bars under the output of the _Task_ and removes them when the _Task_ finishes. The `progressBar` renderer option of the _Task_ moves them:

- `task` draws them under the output of the _Task_.
- `bottom` draws them in the bottom bar, after the title of the _Task_. A _Task_ without a title also draws them there.
- `false` does not draw them.

![Progress bars in the bottom bar](../../examples/screenshots/progress-bottom.png)

With `persistentOutput: true` the filled bars stay after the _Task_ finishes.

![Filled progress bars kept with persistentOutput](../../examples/screenshots/progress-persistent.png)
 A terminal without Unicode support draws the bars with `=` and `-`.

_SimpleRenderer_ and _VerboseRenderer_ append lines, so they log one `PROGRESS` line when a bar is done. _TestRenderer_ logs every `PROGRESS` event, which its `progress` option turns off.
