import { example } from './utils/example'
import { delay, PRESET_TIMER } from 'listr2'

await example<any>(
  'Example for showing the timer per task.',
  [
    {
      title: 'This task will execute.',
      task: async(): Promise<void> => {
        await delay(1000)
      },
      rendererOptions: {
        timer: PRESET_TIMER
      }
    },

    {
      title: 'This task will execute.',
      task: async(): Promise<void> => {
        await delay(1000)
      },
      rendererOptions: {
        timer: PRESET_TIMER
      }
    }
  ],
  { concurrent: false }
)

await example<any>(
  'Example for showing the timer per listr.',
  [
    {
      title: 'This task will execute.',
      task: async(): Promise<void> => {
        await delay(500)
      }
    },

    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        task.title = 'Changing task title.'
        await delay(200)
      }
    }
  ],
  { concurrent: false, rendererOptions: { timer: PRESET_TIMER } }
)

await example<any>(
  'Example for showing the timer per listr in verbose renderer when on fallback.',
  [
    {
      title: 'This task will execute.',
      task: async(): Promise<void> => {
        await delay(500)
      }
    },

    {
      title: 'This task will execute.',
      task: async(_, task): Promise<void> => {
        task.title = 'Changing task title.'
        await delay(200)
      }
    }
  ],
  {
    concurrent: false,
    rendererOptions: { timer: PRESET_TIMER },
    fallbackRendererCondition: true,
    fallbackRendererOptions: { timer: PRESET_TIMER }
  }
)
