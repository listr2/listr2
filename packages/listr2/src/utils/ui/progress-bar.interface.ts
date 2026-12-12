export interface ListrProgressBarOptions {
  /** Label in front of the bar, which tells the bars of one task apart. */
  title?: string
  /**
   * Value that fills the bar.
   *
   * - Without it, the bar shows only the current count and no estimate.
   * - Creating the bar throws a `ListrValidationError` when it is negative or not finite.
   */
  total?: number
  /**
   * Number of cells the bar takes, without its title and counter, where the renderer draws one.
   *
   * - `Infinity` fills the rest of the line.
   * - A terminal too narrow for it shrinks the bar, down to 10 cells.
   * - Creating the bar throws a `ListrValidationError` when it is not a number greater than 0.
   *
   * @defaultValue `40`
   */
  width?: number
  /**
   * Unit of the values the bar shows.
   *
   * - A string follows the values, such as `12/45 files`.
   * - A function formats each value, such as `parseBytes` for `12 MB/45 MB`.
   */
  unit?: string | ListrProgressBarUnit
  /**
   * Shows the rate of the updates in the last 10 seconds per second, such as `3.4 MB/s`, while the bar runs.
   *
   * @defaultValue `false`
   */
  rate?: boolean
}

export type ListrProgressBarUnit = (value: number) => string

export interface ListrProgressBarUpdateOptions {
  /** Milliseconds left, when the task knows it better than the rate of its updates. */
  eta?: number
}

/**
 * The state of a progress bar that a task sends to the renderers.
 */
export interface ListrProgress {
  id: string
  title?: string
  current: number
  total?: number
  done: boolean
}
