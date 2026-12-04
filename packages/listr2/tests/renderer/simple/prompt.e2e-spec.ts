import { Listr, ListrLogger, ListrPromptAdapter, ListrTaskEventType, ProcessOutput } from '#root'
import { VirtualTerminal } from '#tests/utils'

describe('simple renderer: prompt', () => {
  let vt: VirtualTerminal

  beforeEach(() => {
    vt = new VirtualTerminal({ columns: 80, rows: 20 })
  })

  afterEach(() => {
    vt.dispose()
  })

  it.each(['completes', 'fails'])('should end the line of a prompt that %s without ending it itself', async(outcome) => {
    class Question extends ListrPromptAdapter {
      public async run<T = any>(): Promise<T> {
        this.reportStarted()
        // enquirer leaves the answer like this, since the stream of a prompt reports an infinite width
        this.wrapper.stdout(ListrTaskEventType.PROMPT).write('✔ What is your name? · Ada')

        if (outcome === 'fails') {
          this.reportFailed()
        } else {
          this.reportCompleted()
        }

        return undefined as T
      }
    }

    await new Listr(
      [
        { title: 'asking', task: async(_, task): Promise<void> => task.prompt(Question).run() },
        { title: 'after', task: async(): Promise<void> => {} }
      ],
      {
        renderer: 'simple',
        rendererOptions: { logger: new ListrLogger({ processOutput: new ProcessOutput(vt as any, vt as any) }) }
      }
    ).run()

    expect(await vt.content()).toEqual(['❯ asking', '✔ What is your name? · Ada', '✔ asking', '❯ after', '✔ after'])
  })
})
