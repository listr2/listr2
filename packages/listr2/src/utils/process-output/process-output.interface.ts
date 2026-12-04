import type { ProcessOutput } from './process-output'
import type { ProcessOutputStream } from './process-output-stream'
import { ProcessOutputEventType } from '#constants'
import type { EventMap } from '#interfaces'
import { BaseEventMap } from '#interfaces'

export interface ProcessOutputRendererOptions {
  /**
   * Pass your implementation of process output class to write to stdout and stderr.
   *
   * @default 'ProcessOutput'
   * @global global option that can not be temperated with subtasks
   */
  processOutput?: ProcessOutput
}

/**
 * Customize the behavior of the ProcessOutput.
 */
export interface ProcessOutputOptions {
  /**
   * Which captured streams are written. Writes to the other streams are dropped.
   *
   * @defaultValue `[ 'stdout', 'stderr' ]`
   */
  dump?: (keyof ProcessOutputStreamMap)[]
}

export interface ProcessOutputCapture {
  name: keyof ProcessOutputStreamMap
  entry: string
}

export type ProcessOutputStreamMap = Record<'stdout' | 'stderr', ProcessOutputStream>

/**
 * Event map for the ProcessOutput.
 *
 * @see {@link https://listr2.kilic.dev/renderer/process-output.html}
 */
export declare class ProcessOutputEventMap extends BaseEventMap implements EventMap<ProcessOutputEventType> {
  [ProcessOutputEventType.RESIZE]: never
  [ProcessOutputEventType.EXIT]: never
}
