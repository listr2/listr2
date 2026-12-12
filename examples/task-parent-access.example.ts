import { example } from './utils/example'
import type { Listr } from 'listr2'
import { delay } from 'listr2'

interface Ctx {
  skip: boolean
}

await example<Ctx>(
  'Example for subtasks with different renderer options.',
  [
    {
      title: 'This task will execute.',
      task: (_, task): Listr =>
        task.newListr(
          (parent) => [
            {
              title: 'This is a subtask.',
              task: async(): Promise<void> => {
                await delay(3000)
                parent.title = 'I am changing title from subtask.'
              }
            },
            {
              title: 'This is an another subtask.',
              task: async(): Promise<void> => {
                await delay(2000)
              }
            }
          ],
          { concurrent: true }
        )
    }
  ],
  { concurrent: false }
)
