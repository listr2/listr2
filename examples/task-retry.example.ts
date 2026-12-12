import { example } from './utils/example'
import { delay } from 'listr2'

await example(
  'Retrying a failing task up to three times.',
  [
    {
      title: 'Some type errors',
      task: async(_, task): Promise<void> => {
        await delay(1000)
        task.output = 'test'

        await delay(1000)
        const retry = task.isRetrying()

        if (retry.count > 0) {
          task.output = `I am self aware that I am retrying for the ${retry.count}th time.`
        }

        await delay(1000)
        throw new Error('This type can not be assigned to type with, oh noes')
      },
      retry: 3
    }
  ],
  { exitOnError: false }
)

await example(
  'Reading the error of the last try while retrying.',
  [
    {
      title: 'Some type errors',
      task: async(_, task): Promise<void> => {
        await delay(1000)
        task.output = 'test'

        await delay(1000)
        const retry = task.isRetrying()

        if (retry.count > 0) {
          task.output = `Last error was, i can further process it: ${retry.error}`
        }

        await delay(1000)
        throw new Error('This type can not be assigned to type with, oh noes')
      },
      retry: 3
    }
  ],
  { exitOnError: false }
)

await example(
  'Retrying with a delay between the tries.',
  [
    {
      title: 'Some type errors',
      task: async(_, task): Promise<void> => {
        await delay(1000)
        task.output = 'test'

        await delay(1000)
        const retry = task.isRetrying()

        if (retry.count > 0) {
          task.output = `I am self aware that I am retrying for the ${retry.count}th time.`
        }

        await delay(1000)
        throw new Error('This type can not be assigned to type with, oh noes')
      },
      retry: {
        tries: 3,
        delay: 3000
      }
    }
  ],
  { exitOnError: false }
)
