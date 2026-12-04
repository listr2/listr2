import type { EventMap } from './event.interface'
import { BaseEventMap } from './event.interface'
import { ProcessOutputEventType } from '#constants'

/**
 * Event map for the ProcessOutput.
 *
 * @see {@link https://listr2.kilic.dev/renderer/process-output.html}
 * @see {@link module:listr2.ProcessOutputEventType}
 */
export declare class ProcessOutputEventMap extends BaseEventMap implements EventMap<ProcessOutputEventType> {
  [ProcessOutputEventType.RESIZE]: never
  [ProcessOutputEventType.EXIT]: never
}
