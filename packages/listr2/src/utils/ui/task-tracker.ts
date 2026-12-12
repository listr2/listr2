import { ListrTaskEventType } from '#constants'
import type { Task } from '#lib'

/**
 * Tracks which tasks closed and which a renderer froze since the last `track()`, since a list that runs again keeps its tasks from the last run.
 */
export class TaskTracker {
  private readonly closed = new Set<string>()
  private readonly frozen = new Set<string>()
  private readonly watched = new Map<string, () => void>()

  public track(tasks: Task<any, any, any>[]): void {
    this.closed.clear()
    this.frozen.clear()
    this.watch(tasks)
  }

  public isClosed(task: Task<any, any, any>): boolean {
    return this.closed.has(task.id)
  }

  public freeze(task: Task<any, any, any>): void {
    this.frozen.add(task.id)
  }

  public isFrozen(task: Task<any, any, any>): boolean {
    return this.frozen.has(task.id)
  }

  public untrack(): void {
    this.watched.forEach((off) => off())
    this.watched.clear()
  }

  private watch(tasks: Task<any, any, any>[]): void {
    for (const task of tasks) {
      this.closed.delete(task.id)
      // a task that never closed still holds the listeners of the last run
      this.watched.get(task.id)?.()

      const onClosed = (): void => {
        this.closed.add(task.id)
      }
      const onSubtask = (subtasks: Task<any, any, any>[]): void => {
        this.watch(subtasks)
      }

      task.on(ListrTaskEventType.CLOSED, onClosed)
      task.on(ListrTaskEventType.SUBTASK, onSubtask)
      this.watched.set(task.id, () => {
        task.off(ListrTaskEventType.CLOSED, onClosed)
        task.off(ListrTaskEventType.SUBTASK, onSubtask)
      })
    }
  }
}
