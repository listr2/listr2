import type { ListrBaseClassOptions, ListrTask } from 'listr2'
import { delay, Listr, ListrLogger, ListrLogLevels } from 'listr2'

const logger = new ListrLogger({ useIcons: false })

const example = async(title: string, tasks: ListrTask[], options?: ListrBaseClassOptions<any, any, any>): Promise<void> => {
  logger.log(ListrLogLevels.STARTED, title)

  try {
    await new Listr(tasks, { concurrent: true, ...options }).run()
  } catch(e: any) {
    logger.log(ListrLogLevels.FAILED, e.message)
  }
}

await example('A progress bar with a total, which shows the time left once it can tell.', [
  {
    title: 'Downloading images',
    task: async(_, task): Promise<void> => {
      const bar = task.progress({ total: 30 })

      for (let index = 1; index <= 30; index++) {
        bar.increment()
        await delay(100)
      }
    }
  }
])

await example('Several progress bars on one task, under its output, and one with its own width.', [
  {
    title: 'Downloading assets',
    task: async(_, task): Promise<void> => {
      const images = task.progress({ title: 'images', total: 30 })
      const fonts = task.progress({
        title: 'fonts', total: 10, width: 20
      })

      for (let index = 1; index <= 30; index++) {
        task.output = `Fetching images/${index}.png.`
        images.increment()

        if (index % 3 === 0) {
          fonts.increment()
        }

        await delay(100)
      }
    }
  }
])

await example('A progress bar without a total, which only counts.', [
  {
    title: 'Importing rows',
    task: async(_, task): Promise<void> => {
      const rows = task.progress({ title: 'rows' })

      for (let index = 0; index < 20; index++) {
        rows.increment(137)
        await delay(100)
      }
    }
  }
])

await example('A progress bar whose total grows while it runs, and whose task knows the time left.', [
  {
    title: 'Crawling pages',
    task: async(_, task): Promise<void> => {
      const pages = task.progress({ title: 'pages', total: 10 })

      for (let index = 1; index <= 20; index++) {
        if (index === 8) {
          pages.total = 20
        }

        pages.update(index, { eta: (20 - index) * 150 })
        await delay(150)
      }
    }
  }
])

await example('Progress bars in the bottom bar, labelled with the title of their task.', [
  {
    title: 'Compiling',
    task: async(_, task): Promise<void> => {
      const bar = task.progress({ total: 20 })

      for (let index = 0; index < 20; index++) {
        bar.increment()
        await delay(100)
      }
    },
    rendererOptions: { progressBar: 'bottom' }
  },
  {
    title: 'Bundling',
    task: async(_, task): Promise<void> => {
      const bar = task.progress({ total: 20 })

      for (let index = 0; index < 20; index++) {
        bar.increment()
        await delay(150)
      }
    },
    rendererOptions: { progressBar: 'bottom' }
  }
])

await example('Progress bars that stay filled after the task, with persistentOutput.', [
  {
    title: 'Uploading',
    task: async(_, task): Promise<void> => {
      const bar = task.progress({ title: 'files', total: 10 })

      for (let index = 0; index < 10; index++) {
        bar.increment()
        await delay(100)
      }
    },
    rendererOptions: { persistentOutput: true }
  }
])

await example(
  'A failed task keeps its progress bar where it stopped.',
  [
    {
      title: 'Migrating',
      task: async(_, task): Promise<void> => {
        const bar = task.progress({ title: 'tables', total: 10 })

        for (let index = 1; index <= 10; index++) {
          if (index === 6) {
            throw new Error('Table 6 is locked.')
          }

          bar.increment()
          await delay(100)
        }
      },
      rendererOptions: { persistentOutput: true }
    }
  ],
  { exitOnError: true }
)

await example(
  'The simple renderer logs each progress bar once it is done.',
  [
    {
      title: 'Downloading assets',
      task: async(_, task): Promise<void> => {
        const images = task.progress({ title: 'images', total: 10 })
        const fonts = task.progress({ title: 'fonts', total: 5 })

        for (let index = 1; index <= 10; index++) {
          images.increment()

          if (index % 2 === 0) {
            fonts.increment()
          }

          await delay(50)
        }
      }
    }
  ],
  { renderer: 'simple' }
)
