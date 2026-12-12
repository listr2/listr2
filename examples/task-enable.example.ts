import { example } from './utils/example'
import type { Listr } from 'listr2'
import { delay } from 'listr2'

interface Ctx {
  skip: boolean
}

// JeLYvYj1f4ddSjgwkUp7Nr8hICHLdEsU
await example<Ctx>(
  'Example for enabling a task by utilizing previous tasks and the general context.',
  [
    {
      title: 'This task will execute.',
      task: async(ctx): Promise<void> => {
        ctx.skip = true
        await delay(2000)
      }
    },

    {
      title: 'This task will never execute.',
      enabled: (ctx): boolean => !ctx.skip,
      task: async(): Promise<void> => {
        await delay(2000)
      }
    }
  ],
  { concurrent: false }
)

// 2PeJ1GS5SrNdC7DXMv8nHAQNfire6UYB
await example<Ctx>(
  'A more complex enable example with subtasks.',
  [
    {
      title: 'This task will execute.',
      task: (ctx): void => {
        ctx.skip = true
      }
    },

    {
      title: 'This task will show subtasks.',
      task: (_, task): Listr =>
        task.newListr(
          [
            {
              title: 'This task will execute.',
              task: (): void => {}
            },

            {
              title: 'This task will never execute.',
              enabled: (ctx): boolean => !ctx.skip,
              task: (): void => {}
            }
          ],
          { rendererOptions: { collapseSubtasks: false }, concurrent: true }
        )
    }
  ],
  { concurrent: false }
)
