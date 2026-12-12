import type { ListrBaseClassOptions, ListrGetRendererClassFromValue, ListrPrimaryRendererValue, ListrRendererValue, ListrSecondaryRendererValue, ListrTask } from 'listr2'
import { Listr, ListrLogger, ListrLogLevels } from 'listr2'

const logger = new ListrLogger({ useIcons: false })

/**
 * Runs one example: logs its title, runs its tasks, and logs the context they finish with or the error they fail with.
 * Returns the list, so an example can read what the run left behind, such as its errors.
 */
export async function example<
  Ctx = any,
  Renderer extends ListrRendererValue = ListrPrimaryRendererValue,
  FallbackRenderer extends ListrRendererValue = ListrSecondaryRendererValue
>(
  title: string,
  tasks:
    | ListrTask<Ctx, ListrGetRendererClassFromValue<Renderer>, ListrGetRendererClassFromValue<FallbackRenderer>>
    | ListrTask<Ctx, ListrGetRendererClassFromValue<Renderer>, ListrGetRendererClassFromValue<FallbackRenderer>>[],
  options?: ListrBaseClassOptions<Ctx, Renderer, FallbackRenderer>
): Promise<Listr<Ctx, Renderer, FallbackRenderer>> {
  logger.log(ListrLogLevels.STARTED, title)

  const list = new Listr<Ctx, Renderer, FallbackRenderer>(tasks, options)

  try {
    const context = await list.run()

    logger.log(ListrLogLevels.COMPLETED, ['ctx: %o', context])
  } catch(e: any) {
    logger.log(ListrLogLevels.FAILED, e)
  }

  return list
}
