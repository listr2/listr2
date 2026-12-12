import { example } from './utils/example'
import { ListrEnquirerPromptAdapter } from '@listr2/prompt-adapter-enquirer'
import { delay } from 'listr2'

interface Ctx {
  input: boolean | Record<PropertyKey, boolean>
}

await example<Ctx>(
  'Example for getting user input.',
  [
    {
      title: 'This task will get your input.',
      task: async(ctx, task): Promise<Record<PropertyKey, boolean>> =>
        (ctx.input = await task.prompt(ListrEnquirerPromptAdapter).run<{ test: boolean; other: boolean }>([
          {
            type: 'Select',
            name: 'first',
            message: 'Please select something',
            choices: ['A', 'B', 'C'],
            validate: (response): boolean | string => {
              //  i do declare you valid!
              if (response === 'A') {
                return true
              }
            }
          },
          {
            type: 'Input',
            name: 'second',
            message: 'Please type something in:'
          },
          {
            type: 'Numeral',
            name: 'third',
            message: 'I need a number badly'
          }
        ]))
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
  'You can go ahead with complicated functions with prompts as well.',
  [
    {
      title: 'This task will get your input.',
      task: async(ctx, task): Promise<void> => {
        ctx.input = await task.prompt(ListrEnquirerPromptAdapter).run<boolean>({ type: 'Toggle', message: 'Do you love me?' })

        // do something
        if (ctx.input === false) {
          throw new Error(':/')
        }
      }
    }
  ],
  { concurrent: false }
)

await example<Ctx>(
  'More complicated prompt.',
  [
    {
      title: 'This task will get your input.',
      task: async(ctx, task): Promise<void> => {
        ctx.input = await task.prompt(ListrEnquirerPromptAdapter).run<boolean>({
          type: 'Select',
          message: 'Do you love me?',
          choices: ['test', 'test', 'test', 'test']
        })
      }
    }
  ],
  { concurrent: false }
)

await example<Ctx>(
  'Very complicated prompt.',
  [
    {
      title: 'This task will get your input.',
      task: async(ctx, task): Promise<void> => {
        ctx.input = await task.prompt(ListrEnquirerPromptAdapter).run({
          type: 'Survey',
          message: 'Please rate your experience',
          scale: [
            { name: '1', message: 'Strongly Disagree' },
            { name: '2', message: 'Disagree' },
            { name: '3', message: 'Neutral' },
            { name: '4', message: 'Agree' },
            { name: '5', message: 'Strongly Agree' }
          ],
          margin: [0, 0, 2, 1],
          choices: [
            {
              name: 'interface',
              message: 'The website has a friendly interface.'
            },
            {
              name: 'navigation',
              message: 'The website is easy to navigate.'
            },
            {
              name: 'images',
              message: 'The website usually has good images.'
            },
            {
              name: 'upload',
              message: 'The website makes it easy to upload images.'
            },
            {
              name: 'colors',
              message: 'The website has a pleasing color palette.'
            }
          ]
        })
      }
    }
  ],
  { concurrent: false }
)

await example<Ctx>(
  'Skipping a prompt.',
  [
    {
      title: 'This task will execute.',
      task: async(ctx, task): Promise<void> => {
        void delay(1000).then(() => task.skip('Skip this task.'))

        ctx.input = await task.prompt(ListrEnquirerPromptAdapter).run({
          type: 'Input',
          message: 'Give me some input.'
        })
      }
    },

    {
      title: 'Another task.',
      task: async(): Promise<void> => {
        await delay(1000)
      }
    }
  ],
  {
    concurrent: false
  }
)

await example<Ctx>(
  'Canceling a prompt.',
  [
    {
      title: 'This task will execute and cancel the prompts.',
      task: async(ctx, task): Promise<void> => {
        const prompt = task.prompt(ListrEnquirerPromptAdapter)

        void delay(1000).then(() => prompt.cancel())

        ctx.input = await prompt.run({
          type: 'Input',
          message: 'Give me input before it disappears.'
        })

        void delay(1000).then(() => prompt.cancel())

        ctx.input = await prompt.run([
          {
            name: 'hello',
            type: 'Input',
            message: 'This one will disappear.'
          },
          {
            name: 'hello2',
            type: 'Input',
            message: 'But this one won\'t.'
          }
        ])

        void delay(1000).then(() => prompt.cancel({ throw: true }))

        ctx.input = await prompt.run({
          type: 'Input',
          message: 'This input will throw an error :/.'
        })
      }
    },
    {
      title: 'Another task.',
      task: async(ctx, task): Promise<void> => {
        ctx.input = await task.prompt(ListrEnquirerPromptAdapter).run({
          type: 'Input',
          message: 'Prompt afterwards.'
        })

        await delay(1000)
      }
    }
  ],
  {
    concurrent: false
  }
)
