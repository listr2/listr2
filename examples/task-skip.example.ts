import { example } from './utils/example'

interface Ctx {
  skip: boolean
}

// ws7S3nDQgIm3rqk7S8Z1z9NgWUWyqx6F
await example<Ctx>(
  'Example for skipping a task from the results of function.',
  [
    {
      title: 'This task will execute.',
      task: (_, task): void => {
        task.skip('I am skipping this tasks for reasons.')
      }
    }
  ],
  { concurrent: false }
)

// 8KLp76vGVlGdzoy4HztCYcYe2coxpO7e
await example<Ctx>(
  'Example for skipping a task by using context.',
  [
    {
      title: 'This task will execute.',
      task: (ctx): void => {
        ctx.skip = true
      }
    },

    {
      title: 'This task will never execute.',
      skip: (ctx): boolean => ctx.skip,
      task: (): void => {}
    }
  ],
  { concurrent: false }
)

// 7IvF8C3RevPE0cdsG7QZonUN1JS26n0N
await example<Ctx>(
  'You can also not collapse the skip messages instead of changing the title by setting the collapseSkips option of the default renderer to false.',
  [
    {
      title: 'This task will execute.',
      task: (ctx): void => {
        ctx.skip = true
      }
    },

    {
      title: 'This task will never execute.',
      skip: (ctx): boolean => ctx.skip,
      task: (): void => {}
    }
  ],
  { concurrent: false, rendererOptions: { collapseSkips: false } }
)

// BmDpgfyyKMN40Ei5uinrsuOz1b2lEqtK
await example<Ctx>(
  'skip from function.',
  [
    {
      title: 'This task will execute.',
      task: (ctx): void => {
        ctx.skip = true
      }
    },

    {
      title: 'This task will never execute.',
      skip: (ctx): string | boolean => (ctx.skip ? 'I will be skipped!' : false),
      task: (): void => {}
    }
  ],
  { concurrent: false }
)
