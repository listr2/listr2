import { EventManager } from './event-manager'
import type { ProcessOutputEventType } from '#constants'
import type { ProcessOutputEventMap } from '#interfaces'

export class ProcessOutputEventManager extends EventManager<ProcessOutputEventType, ProcessOutputEventMap> {}
