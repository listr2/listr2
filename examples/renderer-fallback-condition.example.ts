import { example } from './utils/example'
import { delay } from 'listr2'

interface Ctx {
  skip: boolean
}

await example<Ctx>(
  'Renderer fallback when conditions is true.',
  [
    {
      title: 'This task will execute.',
      task: async(): Promise<void> => {
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false, fallbackRendererCondition: (): boolean => 3 > 0 }
)

await example<Ctx>(
  'Renderer fallback when conditions is false.',
  [
    {
      title: 'This task will execute.',
      task: async(): Promise<void> => {
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false, fallbackRendererCondition: (): boolean => 3 < 0 }
)

await example<Ctx>(
  'Fallback try with function.',
  [
    {
      title: 'This task will execute.',
      task: async(): Promise<void> => {
        await delay(500)
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { concurrent: false, fallbackRendererCondition: someTestFunction }
)

function someTestFunction(): boolean {
  let sum = 0
  const total = 2

  for (let index = 0; index < 5; index++) {
    sum += index
  }

  return sum > total
}
