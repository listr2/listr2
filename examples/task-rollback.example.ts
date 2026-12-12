import { example } from './utils/example'
import type { Listr } from 'listr2'
import { delay } from 'listr2'

interface Ctx {
  skip: boolean
}

// 4SIhMkI14b8s2hW1esiORoa1UINGHwAr
await example<Ctx>(
  'This would trigger the rollback functionality if the parent task fails.',
  [
    {
      title: 'Something with rollback.',
      task: (_, task): Listr =>
        task.newListr(
          [
            {
              title: 'This task will fail.',
              task: async(): Promise<void> => {
                await delay(2000)
                throw new Error('This task failed after 2 seconds.')
              }
            },
            {
              title: 'This task will execute.',
              task: (_, task): void => {
                task.title = 'I will change my title if this executes.'
              }
            }
          ],
          { exitOnError: true }
        ),
      rollback: async(_, task): Promise<void> => {
        task.title = 'I am trying to rollback stuff, previous action failed.'

        await delay(1000)

        task.title = 'Doing something other than this.'

        await delay(1000)

        task.title = 'Some actions required rollback stuff.'
      }
    }
  ],
  {
    concurrent: false,
    exitOnError: true
  }
)

// vnT6mmZ5GtNqgXaPHqXxTIpDm5sltAZx
await example<Ctx>(
  'Rollback in normal task.',
  [
    {
      title: 'Something with rollback in the subtask itself.',
      task: (_, task): Listr =>
        task.newListr(
          [
            {
              title: 'This task will execute.',
              task: async(): Promise<void> => {
                await delay(1000)
              }
            },
            {
              title: 'This task will fail.',
              task: async(): Promise<void> => {
                await delay(2000)

                throw new Error('This task failed after 2 seconds.')
              },
              rollback: async(_, task): Promise<void> => {
                task.title = 'I am trying to rollback stuff, previous action failed.'

                await delay(1000)

                task.title = 'Doing something other than this.'

                await delay(1000)

                task.title = 'Some actions required rollback stuff.'
              }
            }
          ],
          { exitOnError: true }
        )
    }
  ],
  {
    concurrent: false,
    exitOnError: true
  }
)
