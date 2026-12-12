import { input } from '@inquirer/prompts'

import { example } from './utils/example'
import { ListrInquirerPromptAdapter } from '@listr2/prompt-adapter-inquirer'
import { delay } from 'listr2'

interface Ctx {
  input: string
}

await example<Ctx>(
  'Example for getting user input.',
  [
    {
      title: 'This task will get your input.',
      task: async(ctx, task): Promise<string> => (ctx.input = await task.prompt(ListrInquirerPromptAdapter).run(input, { message: 'Please give me some input' }))
    },
    {
      title: 'Now I will show the input value.',
      task: (ctx, task): void => {
        task.output = ['%o', ctx.input]
      },
      rendererOptions: {
        persistentOutput: true
      }
    }
  ],
  { concurrent: false }
)

await example<Ctx>(
  'Canceling a prompt.',
  [
    {
      title: 'This task will execute and cancel the prompts.',
      task: async(ctx, task): Promise<void> => {
        const prompt = task.prompt(ListrInquirerPromptAdapter)

        void delay(1000).then(() => prompt.cancel())

        ctx.input = await prompt.run(input, {
          message: 'Give me input before it disappears.'
        })
      }
    }
  ],
  {
    concurrent: false
  }
)
