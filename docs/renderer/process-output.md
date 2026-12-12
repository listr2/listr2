---
title: Process Output
order: 110
tag:
  - advanced
  - output
category:
  - logger
---

# {{ $frontmatter.title }}

[ProcessOutput](/api/listr2/classes/ProcessOutput.html) and [ProcessOutputStream](/api/listr2/classes/ProcessOutputStream.html) coordinate writes to `process.stdout` and `process.stderr` for _ListrLogger_, keeping external console output from corrupting an active task list.

<!-- more -->

<Version version="v6.0.0" /><GithubIssue :issue="651" />

## How Output Capture Works

Interactive renderers like _DefaultRenderer_ hijack `process.stdout` and `process.stderr` while a run is active so stray logs do not tear the live task list. Non-interactive renderers write straight to the streams without hijacking them.

<Version version="v12.0.0" />

When anything writes to `process.stdout` or `process.stderr` (such as `console.log`) while _DefaultRenderer_ is active, _ProcessOutput_ prints those lines cleanly above the running task list as they arrive. You can still suppress a stream with the `dump` option (any stream omitted from `dump` is dropped).

![Console output printed above the running task list](../../examples/screenshots/process-output.png)

<Caption>

Calls to `console.log` appear cleanly above the active task list as they arrive.

</Caption>

::: warning

Child processes spawned with `stdio: 'inherit'` write directly to the terminal and bypass _ProcessOutput_. Pipe their output into [`task.stdout()`](../task/output.md) instead.

:::

When the renderer finishes and releases _ProcessOutput_, the original streams are restored and any remaining captured output is flushed in arrival order.

## Writing Through _ProcessOutput_

If you are building a custom renderer or logger, write through _ProcessOutput_ instead of calling `process.stdout.write` directly so your writes stay synchronized with the hijack/release cycle.

- Use `output.toStdout(buffer)` and `output.toStderr(buffer)` for regular writes (the underlying stream wrappers are also exposed on `output.stream`).
- For live-updating renderers, _ProcessOutput_ manages the live region directly:
  - `output.update(text)` redraws the live region in place.
  - `output.persist(text)` prints finished lines permanently above the live region.
  - `output.clear()` erases the live region.
  - `output.hasPersisted` reports whether anything has been persisted since `hijack()`.

### Resize Events & Job Control

While hijacked, `output.events` emits `ProcessOutputEventType.RESIZE` whenever the terminal size changes. Listen for it to re-render your live region for the new dimensions (if no listener redraws it, _ProcessOutput_ reprints the previous frame).

```typescript
import { ProcessOutputEventType } from 'listr2'

output.hijack()
output.events.on(ProcessOutputEventType.RESIZE, () => output.update(draw()))
```

On non-Windows TTYs, _ProcessOutput_ also restores the cursor when the process is suspended with `Ctrl+Z` (`SIGTSTP`) and redraws the live region when resumed (`SIGCONT`).

## Extending _ProcessOutput_

You can pass your own `WriteStream`s to `new ProcessOutput(stdout, stderr)` (for example, to write to a log file) or subclass _ProcessOutput_ and inject it through _ListrLogger_. Because every built-in renderer writes through _ListrLogger_, this controls output for all of them.

::: info

If you override `update()`, `persist()`, or `clear()` in a subclass used with _DefaultRenderer_, make sure to call `super` so live-region tracking stays intact.

:::

### Changing the Behavior

<Version version="v6.1.0" /><GithubIssue :issue="670" />

Inject your custom _ProcessOutput_ instance into _ListrLogger_ to customize how all renderer output is handled.

::: details <CodeExampleIcon /> Code Example

<<< @../../examples/docs/renderer/process-output/change-behavior.ts

:::

## Routing All Output to `stderr`

<GithubIssue :issue="716" />

Because every renderer writes through the _ProcessOutput_ on _ListrLogger_, you can keep `stdout` clean and pipeable (e.g. emitting `JSON` to pipe into `jq`) while the live UI and final summary still appear in the terminal on `stderr`.

Pass `process.stderr` for both the `stdout` and `stderr` slots of _ProcessOutput_, then inject the logger into the renderer.

There is one caveat: piping `stdout` makes it non-`TTY`, which normally steps _Listr_ down to the fallback renderer with a default logger. To keep _DefaultRenderer_ and route the fallback through the same logger, set `forceTTY` and provide the logger on both `rendererOptions` and `fallbackRendererOptions`.

::: details <CodeExampleIcon /> Code Example

<<< @../../examples/docs/renderer/process-output/route-to-stderr.ts

:::
