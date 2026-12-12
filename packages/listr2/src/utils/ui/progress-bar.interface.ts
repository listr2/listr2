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
}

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
