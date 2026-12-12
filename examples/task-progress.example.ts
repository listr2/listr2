import { Readable } from 'node:stream'

import { example } from './utils/example'
import { delay, parseBytes } from 'listr2'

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

await example('Progress bars in units, with the rate per second.', [
  {
    title: 'Downloading the release',
    task: async(_, task): Promise<void> => {
      const archive = task.progress({
        title: 'archive', total: 48_200_000, unit: parseBytes, rate: true
      })
      const files = task.progress({
        title: 'files', total: 120, unit: 'files', rate: true
      })

      for (let index = 1; index <= 40; index++) {
        archive.increment(1_205_000)
        files.increment(3)
        await delay(100)
      }
    }
  }
])

await example('A progress bar that counts the bytes of a stream it tracks, which works the same for a fetch response or a web stream.', [
  {
    title: 'Streaming the backup',
    task: async(_, task): Promise<void> => {
      const bar = task.progress({
        title: 'backup', total: 24_000_000, unit: parseBytes, rate: true
      })
      const chunks = async function* (): AsyncGenerator<Buffer> {
        for (let index = 0; index < 40; index++) {
          await delay(100)
          yield Buffer.alloc(600_000)
        }
      }

      for await (const _ of bar.track(Readable.from(chunks()))) {
        // write the chunk somewhere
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
], { concurrent: true })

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
