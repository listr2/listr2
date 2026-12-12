import { Listr, ListrLogger, ListrValidationError, ProcessOutput } from '#root'
import { VirtualTerminal } from '#tests/utils'

describe('task: progress', () => {
  it('should send each change of a bar and fill it when the task completes', async() => {
    const events: unknown[] = []

    await new Listr(
      [
        {
          title: 'download',
          task: (_, task): void => {
            task.task.on('PROGRESS' as any, (progress: any) => events.push({ ...progress, id: undefined }))

            const bar = task.progress({ title: 'files', total: 4 })

            bar.increment()
            bar.update(3)
          }
        }
      ],
      { renderer: 'silent' }
    ).run()

    expect(events).toEqual([
      {
        id: undefined, title: 'files', current: 0, total: 4, done: false
      },
      {
        id: undefined, title: 'files', current: 1, total: 4, done: false
      },
      {
        id: undefined, title: 'files', current: 3, total: 4, done: false
      },
      {
        id: undefined, title: 'files', current: 4, total: 4, done: true
      }
    ])
  })

  it('should keep a failed bar where it stopped', async() => {
    let done: boolean
    let current: number

    await expect(
      new Listr(
        [
          {
            title: 'download',
            task: (_, task): void => {
              const bar = task.progress({ total: 4 })

              bar.update(2)
              task.task.on('STATE' as any, () => {
                done = bar.isDone()
                current = bar.current
              })

              throw new Error('failed')
            }
          }
        ],
        { renderer: 'silent' }
      ).run()
    ).rejects.toThrow('failed')

    expect({ done, current }).toEqual({ done: false, current: 2 })
  })

  it('should throw for a negative total', async() => {
    await expect(
      new Listr([{
        title: 'download', task: (_, task): void => {
          task.progress({ total: -1 })
        }
      }], { renderer: 'silent' }).run()
    ).rejects.toThrow(new ListrValidationError('The total option must be a number of 0 or more, but it is -1.'))
  })

  describe('default renderer', () => {
    let vt: VirtualTerminal

    beforeEach(() => {
      vt = new VirtualTerminal({
        columns: 60, rows: 20, frames: true
      })
    })

    afterEach(() => {
      vt.dispose()
    })

    const run = async(rendererOptions: Record<string, unknown>, title = 'download'): Promise<void> => {
      await new Listr(
        [
          {
            title,
            task: async(_, task): Promise<void> => {
              const images = task.progress({ title: 'images', total: 4 })
              const fonts = task.progress({ title: 'fonts' })

              task.output = 'fetching'
              images.update(2)
              fonts.update(7)
              await vt.flush()
            },
            rendererOptions
          }
        ],
        {
          renderer: 'default',
          rendererOptions: { lazy: true, logger: new ListrLogger({ useIcons: true, processOutput: new ProcessOutput(vt as any, vt as any) }) }
        }
      ).run()
      await vt.flush()
    }

    it('should draw the bars of a task under its output', async() => {
      await run({})

      const frame = vt.frames.find((lines) => lines.some((line) => /fonts +7/.test(line)))

      expect(frame.slice(0, 4).map((line) => line.trimEnd())).toEqual([
        '❯ download',
        '  › fetching',
        expect.stringMatching(/^ {2}images ━+─+ {2}50% 2\/4$/),
        '  fonts  7'
      ])
      expect(frame[2].length).toBeLessThanOrEqual(58)
    })

    it('should draw the bars in the bottom bar with the title of the task', async() => {
      await run({ progressBar: 'bottom' })

      const frame = vt.frames.find((lines) => lines.some((line) => /fonts +7/.test(line)))

      expect(frame.map((line) => line.trimEnd()).filter(Boolean)).toEqual([
        '❯ download',
        '  › fetching',
        expect.stringMatching(/^download images ━+─+ {2}50% 2\/4$/),
        'download fonts  7'
      ])
    })

    it('should remove the bars when the task completes', async() => {
      await run({})

      expect((await vt.content()).map((line) => line.trimEnd()).filter(Boolean)).toEqual(['✔ download'])
    })

    it('should keep the filled bars with persistentOutput', async() => {
      await run({ persistentOutput: true })

      expect((await vt.content()).map((line) => line.trimEnd()).filter(Boolean)).toEqual([
        '✔ download',
        '  › fetching',
        expect.stringMatching(/^ {2}images ━+ 100% 4\/4$/),
        '  fonts  7'
      ])
    })
  })
})
