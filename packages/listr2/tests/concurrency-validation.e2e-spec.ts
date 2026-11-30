import { Listr } from '@root'

describe('concurrency validation', () => {
  const invalidLimits = [0, -0, -1, -Infinity, NaN]

  it.each(invalidLimits)('should reject %p before starting a task', (concurrent) => {
    const task = jest.fn()

    expect(() => new Listr([{ task }], {
      concurrent, renderer: 'silent', registerSignalListeners: false
    })).toThrow(RangeError)
    expect(task).not.toHaveBeenCalled()
  })

  it.each(invalidLimits)('should reject %p in task.newListr', async(concurrent) => {
    const child = jest.fn()

    await new Listr(
      [
        {
          task: (_, task): void => {
            expect(() => task.newListr([{ task: child }], { concurrent })).toThrow(RangeError)
          }
        }
      ],
      { renderer: 'silent', registerSignalListeners: false }
    ).run()

    expect(child).not.toHaveBeenCalled()
  })

  it('should propagate invalid subtask options through run', async() => {
    const list = new Listr([{ task: (_, task): Listr => task.newListr([], { concurrent: 0 }) }], { renderer: 'silent', registerSignalListeners: false })

    await expect(list.run()).rejects.toThrow(RangeError)
  })

  it.each([
    { concurrent: undefined, expected: 1 },
    { concurrent: false, expected: 1 },
    { concurrent: true, expected: 4 },
    { concurrent: 1, expected: 1 },
    { concurrent: 2, expected: 2 },
    { concurrent: Infinity, expected: 4 },
    { concurrent: 0.5, expected: 1 },
    { concurrent: 1.5, expected: 2 }
  ])('should preserve the existing limit for $concurrent', async({ concurrent, expected }) => {
    let active = 0
    let maximum = 0
    const completed: number[] = []

    await new Listr(
      Array.from({ length: 4 }, (_, id) => ({
        task: async(): Promise<void> => {
          active++
          maximum = Math.max(maximum, active)
          await Promise.resolve()
          active--
          completed.push(id)
        }
      })),
      {
        concurrent, renderer: 'silent', registerSignalListeners: false
      }
    ).run()

    expect(maximum).toBe(expected)
    expect(completed.sort()).toEqual([0, 1, 2, 3])
  })
})
