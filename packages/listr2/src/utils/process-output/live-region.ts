import wrapAnsi from 'wrap-ansi'

import { ANSI_ESCAPE_CODES } from '#constants'

/**
 * The lines at the bottom of a stream that are drawn again in place. It only builds the escape sequences, the caller writes them.
 */
export class LiveRegion {
  private lines: string[] = []
  private drawnColumns?: number

  constructor(private readonly stream: NodeJS.WriteStream) {}

  public paint(text: string): string {
    const columns = this.stream.columns ?? 80
    const lines = text === '' ? [] : this.fit(text, columns)
    let start = 0

    // the rows that the terminal reflowed cannot be compared with the lines they were drawn from
    if (columns === this.drawnColumns) {
      while (start < lines.length && lines[start] === this.lines[start]) {
        start++
      }

      if (start === lines.length && lines.length === this.lines.length) {
        return ''
      }
    }

    const output = this.erase(start, columns) + lines.slice(start).map((line) => line + '\n').join('')

    this.lines = lines
    this.drawnColumns = columns

    return output
  }

  public reset(): void {
    this.lines = []
  }

  // erases the rows from the given line to the cursor, from the bottom up, since tmux scrolls a screen that is erased downwards into its scrollback
  private erase(from: number, columns: number): string {
    if (this.lines.length === 0) {
      return ''
    }

    return ANSI_ESCAPE_CODES.ERASE_LINE + (ANSI_ESCAPE_CODES.CURSOR_UP + ANSI_ESCAPE_CODES.ERASE_LINE).repeat(this.height(columns) - from) + ANSI_ESCAPE_CODES.CURSOR_LEFT
  }

  // a terminal that got narrower reflowed the lines into more rows
  private height(columns: number): number {
    return this.lines.reduce((height, line) => height + this.wrap(line, columns).length, 0)
  }

  // the rows that scrolled off the top cannot be erased, so the lines that do not fit above the cursor are dropped from the top
  private fit(text: string, columns: number): string[] {
    const lines = this.wrap(text.replace(/\r?\n$/, ''), columns)

    return lines.slice(Math.max(lines.length - (this.stream.rows ?? 24) + 1, 0))
  }

  // wrap-ansi turns every line break into \n, also where EOL is \r\n
  private wrap(text: string, columns: number): string[] {
    return wrapAnsi(text, columns, {
      hard: true,
      trim: false,
      wordWrap: false
    }).split('\n')
  }
}
