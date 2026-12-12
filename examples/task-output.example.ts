import { Observable } from 'rxjs'
import ZenObservable from 'zen-observable'

import { example } from './utils/example'
import { delay } from 'listr2'

interface Ctx {
  skip: boolean
}

// rMG224TBrLk3ocYtKidc1D4AyZtEHm11
await example<Ctx>(
  'Example output from a task.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        task.output = 'I will push an output. [0]'
        await delay(500)

        task.output = 'I will push an output. [1]'
        await delay(500)

        task.output = 'I will push an output. [2]'
        await delay(500)
      }
    }
  ],
  { concurrent: false }
)

// oYHBlOYGg8juKRkaqigY617eyLbGMuDd
await example<Ctx>(
  'Example output with task with persistent output.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        task.output = 'I will push an output. [0]'
        await delay(500)

        task.output = 'I will push an output. [1]'
        await delay(500)

        task.output = 'I will push an output. [2]'
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false }
)

// 767BkeBTfR1lrS2ANYYH7CLWPATxqyat
await example<Ctx>(
  'Example output to bottom bar from a task.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        task.output = 'I will push an output. [0]'
        await delay(500)

        task.output = 'I will push an output. [1]'
        await delay(500)

        task.output = 'I will push an output. [2]'
        await delay(500)
      },
      rendererOptions: {
        bottomBar: Infinity
      }
    }
  ],
  { concurrent: false }
)

// JMCRBo4OtLm7JB3XbcYoRcCdQRiKfPdP
await example<Ctx>(
  'Example output from a task with no title.',
  [
    {
      task: async(_, task): Promise<void> => {
        task.output = 'I will push an output. [0]'
        await delay(500)

        task.output = 'I will push an output. [1]'
        await delay(500)

        task.output = 'I will push an output. [2]'
        await delay(500)
      }
    }
  ],
  { concurrent: false }
)

// NpGb4ry8b6hlK7VkJ1YcXcVibx0k5Sus
await example<Ctx>(
  'Example persistent output from a task.',
  [
    {
      title: 'Some task task with no persistent output to bottom bar.',
      task: async(_, task): Promise<void> => {
        task.output = 'I will push an output. [0]'
        await delay(500)

        task.output = 'I will push an output. [1]'
        await delay(500)

        task.output = 'I will push an output. [2]'
        await delay(500)
      },
      rendererOptions: {
        bottomBar: true,
        persistentOutput: false
      }
    },

    {
      title: 'Another task with persistent output to bottom bar.',
      task: async(_, task): Promise<void> => {
        task.output = 'I will push an persistent output. [0]'
        await delay(500)

        task.output = 'I will push an persistent output. [1]'
        await delay(500)

        task.output = 'I will push an persistent output. [2]'
        await delay(500)
      },
      rendererOptions: {
        bottomBar: Infinity,
        persistentOutput: true
      }
    }
  ],
  { concurrent: false }
)

await example<Ctx>(
  'Example resetting the streamed output of a task.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        task.output = 'I will push an output. [0]'
        await delay(500)

        task.output = 'I will push an output. [1]'
        await delay(500)

        task.output = null
        await delay(500)

        task.output = 'I will push an output. [2]'
        await delay(500)
      },
      rendererOptions: { outputBar: Infinity, persistentOutput: true }
    }
  ],
  { concurrent: false }
)

// SM8IHVdptzrFs7Qk2bseYbdCwtTf03QT
await example<Ctx>(
  'Example output from a observable.',
  [
    {
      // Task can also handle and observable
      title: 'Observable test.',
      task: (): Observable<string> =>
        new Observable((observer) => {
          observer.next('test')

          void delay(500)
            .then(() => {
              observer.next('changed')

              return delay(500)
            })
            .then(() => {
              observer.complete()
            })
        })
    }
  ],
  { concurrent: false }
)

await example<Ctx>(
  'Example output from a zen-observable.',
  [
    {
      // Task can also handle and observable
      title: 'zen-observable test.',
      task: (): ZenObservable<string> =>
        new ZenObservable((observer) => {
          observer.next('test')

          void delay(500)
            .then(() => {
              observer.next('changed')

              return delay(500)
            })
            .then(() => {
              observer.complete()
            })
        })
    }
  ],
  { concurrent: false }
)

// j7BqsosH97ffW1SQSdkADSm2HnSZQ9nn
await example<Ctx>(
  'Example long multiline output with task with persistent output.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        const start = 'This is a'
        const mid = 'long '
        const end = 'multi line output.'

        task.output = start + mid.repeat(100) + '\n' + mid.repeat(100) + end
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false }
)

await example<Ctx>(
  'Example long multiline output with task with persistent output and wrap.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        const start = 'This is a'
        const mid = 'long '
        const end = 'multi line output.'

        task.output = start + mid.repeat(100) + '\n' + mid.repeat(100) + end
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false, rendererOptions: { formatOutput: 'wrap' } }
)

await example<Ctx>(
  'Example long multiline output with task with persistent output and with skipping empty lines.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        const start = 'This is a'
        const mid = 'long '
        const end = 'multi line output.'

        task.output = start + mid.repeat(100) + '\n' + '\n' + '\n' + mid.repeat(100) + end
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false, rendererOptions: { removeEmptyLines: true } }
)

await example<Ctx>(
  'Example long multiline output with task with persistent output and without skipping empty lines.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        const start = 'This is a'
        const mid = 'long '
        const end = 'multi line output.'

        task.output = start + mid.repeat(100) + '\n' + '\n' + '\n' + mid.repeat(100) + end
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false, rendererOptions: { removeEmptyLines: false } }
)

await example<Ctx>(
  'Example long multiline output with truncating.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        const start = 'This is a'
        const mid = 'long '
        const end = 'multi line output.'

        task.output = start + mid.repeat(100) + '\n' + '\n' + '\n' + mid.repeat(100) + end
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false, rendererOptions: { formatOutput: 'truncate' } }
)

await example<Ctx>(
  'Keep multiple lines of outputs in normal output mode.',
  [
    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        task.output = 'I will push an output. [0]'
        await delay(500)

        task.output = 'I will push an output. [1]'
        await delay(500)

        task.output = 'I will push an output. [2]'
        await delay(500)
      },
      rendererOptions: { outputBar: Infinity, persistentOutput: true }
    }
  ],
  { concurrent: false }
)
