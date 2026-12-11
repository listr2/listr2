import type { ListrLoggerStyleMap } from '#utils'
import { color, figures } from '#utils'

export enum ListrDefaultRendererLogLevels {
  SKIPPED_WITH_COLLAPSE = 'SKIPPED_WITH_COLLAPSE',
  SKIPPED_WITHOUT_COLLAPSE = 'SKIPPED_WITHOUT_COLLAPSE',
  OUTPUT = 'OUTPUT',
  OUTPUT_WITH_BOTTOMBAR = 'OUTPUT_WITH_BOTTOMBAR',
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  COMPLETED_WITH_FAILED_SUBTASKS = 'COMPLETED_WITH_FAILED_SUBTASKS',
  COMPLETED_WITH_FAILED_SISTER_TASKS = 'COMPLETED_WITH_SISTER_TASKS_FAILED',
  RETRY = 'RETRY',
  ROLLING_BACK = 'ROLLING_BACK',
  ROLLED_BACK = 'ROLLED_BACK',
  FAILED = 'FAILED',
  FAILED_WITH_FAILED_SUBTASKS = 'FAILED_WITH_SUBTASKS',
  WAITING = 'WAITING',
  PAUSED = 'PAUSED',
  CANCELLED = 'CANCELLED',
  INDENTATION_GUIDE = 'INDENTATION_GUIDE',
  INDENTATION_GUIDE_START = 'INDENTATION_GUIDE_START',
  INDENTATION_GUIDE_END = 'INDENTATION_GUIDE_END',
  SUMMARY_COMPLETED = 'SUMMARY_COMPLETED',
  SUMMARY_WAITING = 'SUMMARY_WAITING'
}

export const LISTR_DEFAULT_RENDERER_STYLE: ListrLoggerStyleMap<ListrDefaultRendererLogLevels> = {
  icon: {
    [ListrDefaultRendererLogLevels.SKIPPED_WITH_COLLAPSE]: figures.arrowDown,
    [ListrDefaultRendererLogLevels.SKIPPED_WITHOUT_COLLAPSE]: figures.warning,
    [ListrDefaultRendererLogLevels.OUTPUT]: figures.pointerSmall,
    [ListrDefaultRendererLogLevels.OUTPUT_WITH_BOTTOMBAR]: figures.pointerSmall,
    [ListrDefaultRendererLogLevels.PENDING]: figures.pointer,
    [ListrDefaultRendererLogLevels.COMPLETED]: figures.tick,
    [ListrDefaultRendererLogLevels.COMPLETED_WITH_FAILED_SUBTASKS]: figures.warning,
    [ListrDefaultRendererLogLevels.COMPLETED_WITH_FAILED_SISTER_TASKS]: figures.squareSmallFilled,
    [ListrDefaultRendererLogLevels.RETRY]: figures.warning,
    [ListrDefaultRendererLogLevels.ROLLING_BACK]: figures.warning,
    [ListrDefaultRendererLogLevels.ROLLED_BACK]: figures.arrowLeft,
    [ListrDefaultRendererLogLevels.FAILED]: figures.cross,
    [ListrDefaultRendererLogLevels.FAILED_WITH_FAILED_SUBTASKS]: figures.pointer,
    [ListrDefaultRendererLogLevels.WAITING]: figures.squareSmallFilled,
    [ListrDefaultRendererLogLevels.PAUSED]: figures.squareSmallFilled,
    [ListrDefaultRendererLogLevels.CANCELLED]: figures.circleSlash,
    [ListrDefaultRendererLogLevels.INDENTATION_GUIDE]: figures.lineVertical,
    [ListrDefaultRendererLogLevels.INDENTATION_GUIDE_START]: figures.lineDownRight,
    [ListrDefaultRendererLogLevels.INDENTATION_GUIDE_END]: figures.lineUpRight,
    [ListrDefaultRendererLogLevels.SUMMARY_COMPLETED]: figures.arrowUp,
    [ListrDefaultRendererLogLevels.SUMMARY_WAITING]: figures.ellipsis
  },
  color: {
    [ListrDefaultRendererLogLevels.SKIPPED_WITH_COLLAPSE]: color.yellow,
    [ListrDefaultRendererLogLevels.SKIPPED_WITHOUT_COLLAPSE]: color.yellow,
    [ListrDefaultRendererLogLevels.PENDING]: color.yellow,
    [ListrDefaultRendererLogLevels.COMPLETED]: color.green,
    [ListrDefaultRendererLogLevels.COMPLETED_WITH_FAILED_SUBTASKS]: color.yellow,
    [ListrDefaultRendererLogLevels.COMPLETED_WITH_FAILED_SISTER_TASKS]: color.red,
    [ListrDefaultRendererLogLevels.RETRY]: color.yellowBright,
    [ListrDefaultRendererLogLevels.ROLLING_BACK]: color.redBright,
    [ListrDefaultRendererLogLevels.ROLLED_BACK]: color.redBright,
    [ListrDefaultRendererLogLevels.FAILED]: color.red,
    [ListrDefaultRendererLogLevels.FAILED_WITH_FAILED_SUBTASKS]: color.red,
    [ListrDefaultRendererLogLevels.WAITING]: color.dim,
    [ListrDefaultRendererLogLevels.PAUSED]: color.yellowBright,
    [ListrDefaultRendererLogLevels.CANCELLED]: color.red,
    [ListrDefaultRendererLogLevels.INDENTATION_GUIDE]: color.dim,
    [ListrDefaultRendererLogLevels.INDENTATION_GUIDE_START]: color.dim,
    [ListrDefaultRendererLogLevels.INDENTATION_GUIDE_END]: color.dim,
    [ListrDefaultRendererLogLevels.SUMMARY_COMPLETED]: color.green,
    [ListrDefaultRendererLogLevels.SUMMARY_WAITING]: color.dim
  }
}
