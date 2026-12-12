import { Readable } from 'node:stream'

import type { ListrProgressBar } from '#root'
import { Listr, ListrLogger, ListrValidationError, parseBytes, ProcessOutput } from '#root'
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

  it.each([
    [{}, '1500/4000'],
    [{ unit: 'files', rate: true }, '1500/4000 files 750 files/s'],
    [{ unit: parseBytes, rate: true }, '1.5 kB/4.0 kB 750 B/s'],
    [{ total: undefined, rate: true }, '1500 750/s']
  ])('should show the values of a bar with %o', async(options, counter) => {
    let text: string

    vi.spyOn(Date, 'now').mockReturnValue(0)

    try {
      await new Listr(
        [
          {
            title: 'download',
            task: (_, task): void => {
              const bar = task.progress({ total: 4000, ...options })

              vi.spyOn(Date, 'now').mockReturnValue(2000)
              bar.update(1500)
              text = bar.counter()
            }
          }
        ],
        { renderer: 'silent' }
      ).run()
    } finally {
      vi.restoreAllMocks()
    }

    expect(text).toBe(counter)
  })

  it.each([
    ['a response', (): Response => new Response('hello world', { headers: [['content-length', '11']] }), {
      total: 11, current: 11, text: 'hello world'
    }],
    [
      'a compressed response',
      (): Response => new Response('hello world', { headers: [['content-length', '7'], ['content-encoding', 'gzip']] }),
      {
        total: undefined, current: 11, text: 'hello world'
      }
    ],
    ['a web stream', (): ReadableStream => new Response('hello world').body, {
      total: undefined, current: 11, text: 'hello world'
    }],
    ['a Node.js stream of objects', (): Readable => Readable.from([{ row: 1 }, { row: 2 }, 'é']), {
      total: undefined, current: 4, text: '{"row":1}{"row":2}é'
    }]
  ])('should count what flows through %s', async(_, create, expected) => {
    let bar: ListrProgressBar
    let text: string

    await new Listr(
      [
        {
          title: 'download',
          task: async(_, task): Promise<void> => {
            bar = task.progress()

            const tracked = bar.track(create() as any)

            text =
              tracked instanceof Response
                ? await tracked.text()
                : (await Array.fromAsync(tracked)).map((chunk) => (typeof chunk === 'string' || ArrayBuffer.isView(chunk) ? Buffer.from(chunk as any).toString() : JSON.stringify(chunk))).join('')
          }
        }
      ],
      { renderer: 'silent' }
    ).run()

    expect({
      total: bar.total, current: bar.current, text
    }).toEqual(expected)
  })

  it.each([
    [{ total: -1 }, 'The total option must be a number of 0 or more, but it is -1.'],
    [{ width: 0 }, 'The width option must be a number greater than 0, but it is 0.']
  ])('should throw when a bar is created with %o', async(options, message) => {
    await expect(
      new Listr(
        [
          {
            title: 'download',
            task: (_, task): void => {
              task.progress(options)
            }
          }
        ],
        { renderer: 'silent' }
      ).run()
    ).rejects.toThrow(new ListrValidationError(message))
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

    const run = async(rendererOptions: Record<string, unknown>, width?: number): Promise<void> => {
      await new Listr(
        [
          {
            title: 'download',
            task: async(_, task): Promise<void> => {
              const images = task.progress({
                title: 'images', total: 4, width
              })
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

    it('should draw a bar with the cells of its width', async() => {
      await run({}, 10)

      const frame = vt.frames.find((lines) => lines.some((line) => /fonts +7/.test(line)))

      expect(frame[2].trimEnd()).toBe(`  images ${'━'.repeat(5)}${'─'.repeat(5)}  50% 2/4`)
    })

    it('should show the time left in brackets after the counter', async() => {
      await new Listr(
        [
          {
            title: 'download',
            task: async(_, task): Promise<void> => {
              task.progress({ total: 4 }).update(1, { eta: 12000 })
              await vt.flush()
            }
          }
        ],
        {
          renderer: 'default',
          rendererOptions: { lazy: true, logger: new ListrLogger({ useIcons: true, processOutput: new ProcessOutput(vt as any, vt as any) }) }
        }
      ).run()
      await vt.flush()

      expect(vt.frames.flat().find((line) => line.includes('1/4'))?.trimEnd()).toMatch(/^ {2}━+─+ {2}25% 1\/4 \[1[12]s\]$/)
    })

    it('should line up the bars of different tasks in the bottom bar', async() => {
      await new Listr(
        ['compile', 'bundle the assets'].map((title) => ({
          title,
          task: async(_, task): Promise<void> => {
            task.progress({ total: 4 }).update(2)
            await vt.flush()
          },
          rendererOptions: { progressBar: 'bottom' as const }
        })),
        {
          concurrent: true,
          renderer: 'default',
          rendererOptions: { lazy: true, logger: new ListrLogger({ useIcons: true, processOutput: new ProcessOutput(vt as any, vt as any) }) }
        }
      ).run()
      await vt.flush()

      const frame = vt.frames.find((lines) => lines.some((line) => line.startsWith('compile')) && lines.some((line) => line.startsWith('bundle')))

      expect([frame.find((line) => line.startsWith('compile')).search(/[━─]/), frame.find((line) => line.startsWith('bundle')).search(/[━─]/)]).toEqual([18, 18])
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
