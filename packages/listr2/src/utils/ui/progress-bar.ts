import { randomUUID } from 'crypto'

import type { ListrProgress, ListrProgressBarOptions, ListrProgressBarUpdateOptions } from './progress-bar.interface'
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

    const now = Date.now()

    if (this.estimate) {
      return Math.max(this.estimate.eta - (now - this.estimate.time), 0)
    }

    const first = this.samples[0]
    const last = this.samples.at(-1)

    if (!first || now - this.started < 1000 || now - last.time > 10000 || last.time === first.time) {
      return
    }

    const rate = (last.current - first.current) / (last.time - first.time)

    if (!(rate > 0)) {
      return
    }

    return Math.max(this.total - this.current, 0) / rate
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

  public toJSON(): ListrProgress {
    return {
      id: this.id,
      title: this.title,
      current: this.current,
      total: this.total,
      done: this.finished
    }
  }

  private emit(): void {
    this.task.progress$ = this.toJSON()
  }
}
