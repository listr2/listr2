import { randomUUID } from 'crypto'
import { Transform, pipeline } from 'node:stream'
import type { Readable } from 'node:stream'

import type { ListrProgressBarOptions, ListrProgressBarUpdateOptions } from './progress-bar.interface'
import type { Task } from '#lib'
import { validate } from '#utils'

/**
 * Tracks the progress of one part of a task, and estimates the time left from the rate of its recent updates.
 *
 * @see {@link https://listr2.kilic.dev/task/progress.html}
 */
export class ListrProgressBar {
  public readonly id: string = randomUUID()
  public current = 0
  private totalValue?: number
  private finished = false
  private readonly started = Date.now()
  private samples: { time: number, current: number }[] = []
  private estimate?: { time: number, eta: number }

  constructor(
    private readonly task: Task<any, any, any>,
    public readonly options: ListrProgressBarOptions = {}
  ) {
    ListrProgressBar.validateTotal(options.total)

    if (options.width !== undefined) {
      validate({
        name: 'width', value: options.width, valid: options.width > 0, expected: 'must be a number greater than 0'
      })
    }

    this.totalValue = options.total
  }

  private static validateTotal(total: number | undefined): void {
    if (total !== undefined) {
      validate({
        name: 'total', value: total, valid: total >= 0 && Number.isFinite(total), expected: 'must be a number of 0 or more'
      })
    }
  }

  private static size(chunk: unknown): number {
    if (ArrayBuffer.isView(chunk)) {
      return chunk.byteLength
    }

    return typeof chunk === 'string' ? Buffer.byteLength(chunk) : 1
  }

  get title(): string | undefined {
    return this.options.title
  }

  get width(): number | undefined {
    return this.options.width
  }

  get total(): number | undefined {
    return this.totalValue
  }

  set total(total: number | undefined) {
    ListrProgressBar.validateTotal(total)

    this.totalValue = total
    this.emit()
  }

  /**
   * Milliseconds left at the rate of the updates in the last 10 seconds, or undefined while there is no total, too little progress to tell,
   * or no update for 10 seconds.
   */
  get eta(): number | undefined {
    if (this.finished || this.total === undefined) {
      return
    }

    if (this.estimate) {
      return Math.max(this.estimate.eta - (Date.now() - this.estimate.time), 0)
    }

    const rate = this.rate

    if (rate === undefined) {
      return
    }

    return Math.max(this.total - this.current, 0) / rate * 1000
  }

  /** Units per second in the last 10 seconds, or undefined once done, while there is too little progress to tell, or after 10 seconds without an update. */
  get rate(): number | undefined {
    const now = Date.now()
    const first = this.samples[0]
    const last = this.samples.at(-1)

    if (this.finished || !first || now - this.started < 1000 || now - last.time > 10000 || last.time === first.time) {
      return
    }

    const rate = (last.current - first.current) / (last.time - first.time) * 1000

    return rate > 0 ? rate : undefined
  }

  /** The current value and the total in the unit of the bar, such as `12 MB/45 MB`, followed by the rate when the bar shows it and can tell. */
  public counter(): string {
    const { unit } = this.options
    const label = typeof unit === 'string' ? ` ${unit}` : ''
    const counter = [this.current, this.total].filter((value) => value !== undefined).map((value) => typeof unit === 'function' ? unit(value) : value).join('/') + label
    const rate = this.options.rate ? this.rate : undefined

    if (rate === undefined) {
      return counter
    }

    return `${counter} ${typeof unit === 'function' ? unit(rate) : (rate < 10 ? rate.toFixed(1) : Math.round(rate)) + label}/s`
  }

  public increment(step = 1): void {
    this.update(this.current + step)
  }

  public update(current: number, options?: ListrProgressBarUpdateOptions): void {
    const time = Date.now()

    this.current = current
    this.samples.push({ time, current })

    // the oldest sample before the window stays as the start of the rate
    while (this.samples.length > 2 && time - this.samples[1].time >= 10000) {
      this.samples.shift()
    }

    this.estimate = options?.eta === undefined ? undefined : { time, eta: options.eta }
    this.emit()
  }

  /**
   * Counts what flows through a `fetch` response, a web stream, or a Node.js stream, in bytes or in objects, and returns the same kind of source to read from.
   * A response without a compressed body sets the total from its `Content-Length` when the bar has none.
   */
  public track(source: Response): Response
  public track<T>(source: ReadableStream<T>): ReadableStream<T>
  public track<T extends Readable>(source: T): Readable
  public track(source: Response | ReadableStream | Readable): Response | ReadableStream | Readable {
    switch (true) {
      case source instanceof Response: {
        const length = Number(source.headers.get('content-length'))

        if (this.total === undefined && length > 0 && !source.headers.has('content-encoding')) {
          this.total = length
        }

        return new Response(source.body && this.track(source.body), source)
      }

      case source instanceof ReadableStream:
        return source.pipeThrough(
          new TransformStream({
            transform: (chunk, controller): void => {
              this.increment(ListrProgressBar.size(chunk))
              controller.enqueue(chunk)
            }
          })
        )

      default:
        return pipeline(
          source,
          new Transform({
            objectMode: source.readableObjectMode,
            transform: (chunk, _, callback): void => {
              this.increment(ListrProgressBar.size(chunk))
              callback(null, chunk)
            }
          }),
          () => {}
        )
    }
  }

  /** Fills the bar and marks it done, which the task does for its bars when it completes. */
  public done(): void {
    if (this.finished) {
      return
    }

    if (this.total !== undefined) {
      this.current = this.total
    }

    this.finished = true
    this.emit()
  }

  public isDone(): boolean {
    return this.finished
  }

  private emit(): void {
    this.task.progress$ = {
      id: this.id,
      title: this.title,
      current: this.current,
      total: this.total,
      done: this.finished
    }
  }
}
