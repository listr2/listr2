import { example } from './utils/example'
import { delay } from 'listr2'

await example(
  'Example for interrupting the run from a task, which rolls back the tasks in flight.',
  [
    {
      title: 'Provisioning the servers.',
      task: async(): Promise<void> => {
        await delay(5000)
      },
      rollback: async(_, task): Promise<void> => {
        task.title = 'Tearing the servers back down.'

        await delay(1000)
      }
    },
    {
      title: 'Running the health checks.',
      task: async(_, task): Promise<void> => {
        await delay(1000)

        task.output = 'Health check failed, cancelling the run.'

        task.cancel()

        await delay(5000)
      }
    },
    {
      title: 'Deploying the application.',
      task: async(): Promise<void> => {
        await delay(5000)
      },
      rollback: async(_, task): Promise<void> => {
        task.title = 'Rolling back the deployment.'

        await delay(1000)
      }
    }
  ],
  { concurrent: true, renderer: 'default' }
)
