import { AbortPromptError } from '@inquirer/core'
import { input, select } from '@inquirer/prompts'
import { Listr, delay } from 'listr2'

import { ListrInquirerPromptAdapter } from '@root'
import type { MockProcessOutput, RendererSetup } from '@tests/utils'
import { KEYS, RENDERER_SETUP, expectProcessOutputToMatchSnapshot, mockProcessOutput, unmockProcessOutput } from '@tests/utils'

describe.each<RendererSetup>(RENDERER_SETUP)('%s renderer: prompt -> inquirer', (renderer, rendererOptions) => {
  const output: MockProcessOutput = {} as MockProcessOutput

  process.stdout.isTTY = true

  beforeEach(async() => {
    mockProcessOutput(output)
  })

  afterEach(async() => {
    unmockProcessOutput(output)
  })

  it('should render a prompt', async() => {
    const ctx = await new Listr(
      [
        {
          title: 'This task will execute.',
          task: async(ctx, task): Promise<void> => {
            const output = task.prompt(ListrInquirerPromptAdapter).run(input, {
              message: 'Give me some input.'
            })

            await delay(50)

            process.stdin.emit('data', Buffer.from(`test${KEYS.ENTER}`))

            ctx.output = await output
          }
        }
      ],
      {
        concurrent: false,
        renderer,
        rendererOptions
      }
    ).run()

    expect(ctx.output).toBe('test')
    expectProcessOutputToMatchSnapshot(output)
  })

  it('should be able to cancel a prompt', async() => {
    let err: Error

    try {
      await new Listr(
        [
          {
            title: 'This task will execute.',
            task: async(_, task): Promise<void> => {
              const prompt = task.prompt(ListrInquirerPromptAdapter)

              void delay(50).then(() => prompt.cancel())

              await prompt.run(input, {
                message: 'Give me some input.'
              })
            }
          }
        ],
        {
          concurrent: false,
          renderer,
          rendererOptions
        }
      ).run()
    } catch(e) {
      err = e as Error
    }

    expect(err).toEqual(new AbortPromptError({ cause: 'Prompt was cancelled' }))
    expectProcessOutputToMatchSnapshot(output)
  })

  it('should render sequential prompts in the same task', async() => {
    const ctx = await new Listr(
      [
        {
          title: 'This task will execute.',
          task: async(ctx, task): Promise<void> => {
            const first = task.prompt(ListrInquirerPromptAdapter).run(input, {
              message: 'Give me some input.'
            })

            await delay(50)

            process.stdin.emit('data', Buffer.from(`alpha${KEYS.ENTER}`))

            ctx.input = await first

            const second = task.prompt(ListrInquirerPromptAdapter).run(select, {
              message: 'Pick a choice.',
              choices: [
                { name: 'First', value: 'first' },
                { name: 'Second', value: 'second' }
              ]
            })

            await delay(50)

            process.stdin.emit('data', Buffer.from(KEYS.DOWN))
            process.stdin.emit('data', Buffer.from(KEYS.ENTER))

            ctx.select = await second
          }
        }
      ],
      {
        concurrent: false,
        renderer,
        rendererOptions
      }
    ).run()

    const written = [...output.stdout.mock.calls, ...output.stderr.mock.calls].map((calls) => String(calls[0])).join('')

    expect(ctx).toEqual({ input: 'alpha', select: 'second' })
    expect(written).toContain('Give me some input.')
    expect(written).toContain('Pick a choice.')
  })
})
