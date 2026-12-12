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

<Caption>

Two bars under the output of a running _Task_, next to a bar without a total.

</Caption>

- `increment(step = 1)` adds to the current value, and `update(current)` sets it.
- `total` can change while the task runs. Without a `total`, the bar shows only the current count.
- `width` sets how many cells the bar takes, 40 by default. `Infinity` fills the rest of the line, and a narrow terminal shrinks the bar down to 10 cells.
- `done()` fills the bar. A failed _Task_ keeps its bars where they stopped.
- Creating a bar throws a `ListrValidationError` when `total` is negative or not finite.

## Units

`unit` names what the bar counts. A string follows the values, and a function formats every value the bar shows. `parseBytes` formats bytes in decimal units, such as `3.4 MB`.

`rate: true` adds the rate per second of the updates in the last 10 seconds while the bar runs.

```typescript
const archive = task.progress({ title: 'archive', total: size, unit: parseBytes, rate: true })
const files = task.progress({ title: 'files', total: 120, unit: 'files', rate: true })

stream.on('data', (chunk: Buffer) => archive.increment(chunk.length))
```

![Progress bars in bytes and files with their rates](../../examples/screenshots/progress-units.png)

<Caption>

A bar in bytes and a bar in files, each with its rate and the time left.

</Caption>

## Tracking

`track()` counts what flows through a `fetch` response, a web `ReadableStream`, or a Node.js `Readable`, and returns the same kind of source to read from. It counts bytes, and a stream of objects counts one per object.

```typescript
const bar = task.progress({ title: 'archive', unit: parseBytes, rate: true })
const response = bar.track(await fetch(url))

await writeFile('archive.tar', Buffer.from(await response.arrayBuffer()))
```

- A response sets the `total` from its `Content-Length` when the bar has none. A compressed response does not, since `fetch` decompresses the body and its length no longer matches.
- A child process tracks its output with `bar.track(child.stdout)`.
- An error of the source reaches the stream that `track()` returns.

![A progress bar tracking the bytes of a stream](../../examples/screenshots/progress-track.png)

<Caption>

A bar counting the bytes of a stream with `track()`, with its rate and the time left.

</Caption>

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

<Caption>

Bars in the bottom bar with `progressBar: 'bottom'`, labelled with the title of their _Task_.

</Caption>

With `persistentOutput: true` the filled bars stay after the _Task_ finishes.

![Filled progress bars kept with persistentOutput](../../examples/screenshots/progress-persistent.png)

<Caption>

Filled bars kept after the _Task_ with `persistentOutput: true`.

</Caption>

A terminal without Unicode support draws the bars with `=` and `-`.

_SimpleRenderer_ and _VerboseRenderer_ append lines, so they log one `PROGRESS` line when a bar is done. _TestRenderer_ logs every `PROGRESS` event, which its `progress` option turns off.
