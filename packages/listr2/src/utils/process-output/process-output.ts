import { EOL } from 'os'
import { onExit } from 'signal-exit'

import { LiveRegion } from './live-region'
import { ProcessOutputStream } from './process-output-stream'
import type { ProcessOutputCapture, ProcessOutputOptions, ProcessOutputStreamMap } from './process-output.interface'
import { ANSI_ESCAPE_CODES, ProcessOutputEventType } from '#constants'
import { ProcessOutputEventManager } from '#lib'
import { cleanseAnsi } from '#utils'

/**
 * Creates a new Listr2 process-output controller.
 *
 * This is used to control the flow to `process.stdout` and `process.stderr` for all renderers.
 *
 * @see {@link https://listr2.kilic.dev/renderer/process-output.html}
 */
export class ProcessOutput {
  public readonly stream: ProcessOutputStreamMap
  public readonly events = new ProcessOutputEventManager()
  protected active = false
  private readonly region: LiveRegion
  private live = ''
  private drawing = false
  private persisted = false
  private captured: ProcessOutputCapture[] = []
  private removeExitHook?: () => void
  private readonly handlers = {
    resize: (): void => {
      this.events.emit(ProcessOutputEventType.RESIZE)
      // nothing is left to draw when a listener drew for the new size
      this.update(this.live)
    },
    // a SIGTSTP listener keeps the process from stopping, and the shell writes below the live region, so it stays as it is
    SIGTSTP: (): void => {
      this.region.reset()
      this.restore()

      process.off('SIGTSTP', this.handlers.SIGTSTP)
      process.kill(process.pid, 'SIGTSTP')
    },
    // also reached after a SIGSTOP, which never went through SIGTSTP, so the live region is drawn again in place over the shell's lines
    SIGCONT: (): void => {
      process.off('SIGTSTP', this.handlers.SIGTSTP)
      process.on('SIGTSTP', this.handlers.SIGTSTP)

      // a prompt that draws no live region, as with the simple renderer, keeps its cursor
      if (this.live !== '') {
        this.stream.stdout.write(ANSI_ESCAPE_CODES.CURSOR_HIDE)
        this.update(this.live)
      }
    }
  }

  constructor(
    stdout: NodeJS.WriteStream = process.stdout,
    stderr: NodeJS.WriteStream = process.stderr,
    private readonly options?: ProcessOutputOptions
  ) {
    this.stream = {
      stdout: new ProcessOutputStream(stdout),
      stderr: new ProcessOutputStream(stderr)
    }

    this.region = new LiveRegion(stdout)

    this.options = {
      dump: ['stdout', 'stderr'],
      ...options
    }
  }

  get stdout(): NodeJS.WriteStream {
    return this.stream.stdout.out
  }

  get stderr(): NodeJS.WriteStream {
    return this.stream.stderr.out
  }

  get hasPersisted(): boolean {
    return this.persisted
  }

  public hijack(): void {
    if (this.active) {
      throw new Error('ProcessOutput has been already hijacked!')
    }

    this.persisted = false
    this.stream.stdout.write(ANSI_ESCAPE_CODES.CURSOR_HIDE)
    // after the other exit hooks, which may still write to the terminal
    this.removeExitHook = onExit(() => this.restore(), { alwaysLast: true })

    for (const name of Object.keys(this.stream) as (keyof ProcessOutputStreamMap)[]) {
      this.stream[name].hijack((entry) => this.capture(name, entry))
    }

    this.stdout.on('resize', this.handlers.resize)

    // without a terminal there is no shell to give it back to, and windows has no job control
    if (process.platform !== 'win32' && this.stdout.isTTY) {
      process.on('SIGTSTP', this.handlers.SIGTSTP)
      process.on('SIGCONT', this.handlers.SIGCONT)
    }

    this.active = true
  }

  public update(live: string): void {
    this.live = live

    this.write(this.region.paint(live))
  }

  public persist(text: string, live = this.live): void {
    this.live = live

    const above = text === '' ? '' : this.region.paint('') + text + (text.endsWith('\n') ? '' : '\n')

    if (above !== '') {
      this.persisted = true
    }

    this.write(above + this.region.paint(live))
  }

  public clear(): void {
    this.update('')
  }

  public release(): void {
    if (!this.active) {
      return
    }

    this.stdout.off('resize', this.handlers.resize)
    process.off('SIGTSTP', this.handlers.SIGTSTP)
    process.off('SIGCONT', this.handlers.SIGCONT)

    this.region.reset()
    this.live = ''
    this.drawing = false

    Object.values(this.stream).forEach((stream) => stream.release())
    this.take().forEach((message) => this.stream[message.name].write(message.entry + EOL))

    this.restore()
    this.removeExitHook?.()
    this.removeExitHook = undefined

    this.active = false
  }

  public toStdout(buffer: string, eol = true): boolean {
    if (eol) {
      buffer = buffer + EOL
    }

    return this.stream.stdout.write(buffer)
  }

  public toStderr(buffer: string, eol = true): boolean {
    if (eol) {
      buffer = buffer + EOL
    }

    return this.stream.stderr.write(buffer)
  }

  private write(frame: string): void {
    if (frame === '') {
      return
    }

    if (!this.drawing) {
      this.drawing = true
      queueMicrotask(() => this.flush())
    }

    this.stream.stdout.write(this.stdout.isTTY ? ANSI_ESCAPE_CODES.SYNC_START + frame + ANSI_ESCAPE_CODES.SYNC_END : frame)
  }

  private capture(name: keyof ProcessOutputStreamMap, entry: string): void {
    if (!this.options.dump.includes(name)) {
      return
    }

    this.captured.push({ name, entry })

    if (this.drawing) {
      queueMicrotask(() => this.flush())
    }
  }

  private flush(): void {
    const captured = this.take()

    if (captured.length === 0) {
      return
    }

    if (captured.every((message) => message.name === 'stdout')) {
      this.persist(captured.map((message) => message.entry).join(EOL))

      return
    }

    this.write(this.region.paint(''))
    captured.forEach((message) => this.stream[message.name].write(message.entry + EOL))
    this.persisted = true
    this.write(this.region.paint(this.live))
  }

  private take(): ProcessOutputCapture[] {
    const captured = this.captured.map((message) => ({ ...message, entry: cleanseAnsi(message.entry) })).filter((message) => message.entry)

    this.captured = []

    return captured
  }

  // a terminal left in a synchronized update shows nothing anymore, so end it in case the process stops in the middle of a frame
  private restore(): void {
    this.stream.stdout.write((this.stdout.isTTY ? ANSI_ESCAPE_CODES.SYNC_END : '') + ANSI_ESCAPE_CODES.CURSOR_SHOW)
  }
}
