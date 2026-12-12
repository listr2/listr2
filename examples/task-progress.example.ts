import { delay, Listr } from 'listr2'

await new Listr(
  [
    {
      title: 'Downloading assets',
      task: async(_, task): Promise<void> => {
        const images = task.progress({ title: 'images', total: 30 })
        const fonts = task.progress({ title: 'fonts', total: 10 })

        for (let i = 0; i < 30; i++) {
          task.output = `fetching images/${i}.png`
          images.increment()

          if (i % 3 === 0) {
            fonts.increment()
          }

          await delay(100)
        }
      }
    },
    {
      title: 'Importing rows',
      task: async(_, task): Promise<void> => {
        const rows = task.progress({ title: 'rows' })

        for (let i = 0; i < 20; i++) {
          rows.increment(137)
          await delay(50)
        }
      },
      rendererOptions: { persistentOutput: true }
    },
    {
      title: 'Bundling',
      task: async(_, task): Promise<void> => {
        const bar = task.progress({ total: 20 })

        for (let i = 0; i < 20; i++) {
          bar.increment()
          await delay(50)
        }
      },
      rendererOptions: { progressBar: 'bottom' }
    }
  ],
  { concurrent: true }
).run()
