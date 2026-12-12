import { ANSI_ESCAPE_CODES, Listr, ListrLogger, ProcessOutput } from '#root'
import { VirtualTerminal } from '#tests/utils'

describe('default renderer: job control', () => {
  let vt: VirtualTerminal

  const options = (): any => ({
    renderer: 'default',
    rendererOptions: {
      lazy: true,
      logger: new ListrLogger({ useIcons: true, processOutput: new ProcessOutput(vt as any, vt as any) })
    }
  })

  beforeEach(() => {
    vt = new VirtualTerminal({ columns: 80, rows: 20 })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vt.dispose()
  })

  it('should draw below the shell when the job draws before it handles the SIGCONT', async() => {
    vi.spyOn(process, 'kill').mockImplementation(() => true)

    const screen = vt.write

    await new Listr(
      [
        {
          title: 'running',
          task: async(_, task): Promise<void> => {
            process.emit('SIGTSTP', 'SIGTSTP')
            screen('[1]+  Stopped\n$ fg\n')
            // timers run before the signal watcher once the job continues
            task.output = 'still running'
            process.emit('SIGCONT', 'SIGCONT')
          }
        }
      ],
      options()
    ).run()

    expect(await vt.content()).toEqual(['❯ running', '[1]+  Stopped', '$ fg', '✔ running'])
  })

  it('should keep what the shell writes and draw below it when the job stops and continues', async() => {
    vi.spyOn(process, 'kill').mockImplementation(() => true)

    const screen = vt.write

    await new Listr(
      [
        {
          title: 'running',
          task: async(): Promise<void> => {
            process.emit('SIGTSTP', 'SIGTSTP')
            screen('[1]+  Stopped\n$ fg\n')
            process.emit('SIGCONT', 'SIGCONT')
          }
        }
      ],
      options()
    ).run()

    expect(await vt.content()).toEqual(['❯ running', '[1]+  Stopped', '$ fg', '✔ running'])
  })

  it('should still show the cursor to the shell when the job stops a second time', async() => {

    const kill = vi.spyOn(process, 'kill').mockImplementation(() => true)
    let written: string[]

    await new Listr(
      [
        {
          title: 'running',
          task: async(): Promise<void> => {
            process.emit('SIGTSTP', 'SIGTSTP')
            process.emit('SIGCONT', 'SIGCONT')

            const before = vt.writes.length

            process.emit('SIGTSTP', 'SIGTSTP')
            written = vt.writes.slice(before)
            process.emit('SIGCONT', 'SIGCONT')
          }
        }
      ],
      options()
    ).run()

    expect(kill).toHaveBeenCalledTimes(2)
    expect(written).toEqual([ANSI_ESCAPE_CODES.SYNC_END + ANSI_ESCAPE_CODES.CURSOR_SHOW])
  })
})
