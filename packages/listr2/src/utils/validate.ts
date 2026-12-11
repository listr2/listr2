import { ListrValidationError } from '#interfaces'

/**
 * Throws a `ListrValidationError` that names the option and its value, when the value is not one that the option accepts.
 */
export function validate(option: { name: string, value: unknown, valid: boolean, expected: string }): void {
  if (!option.valid) {
    throw new ListrValidationError(`The ${option.name} option ${option.expected}, but it is ${typeof option.value === 'string' ? `'${option.value}'` : String(option.value)}.`)
  }
}

/**
 * Throws a `ListrValidationError` for a `logger` that is not a `ListrLogger`, or a `timer`, `timestamp` or `pausedTimer` that is not a preset, which the renderers that log share.
 */
export function validateLoggerOptions(options: Partial<Record<'logger' | 'timer' | 'timestamp' | 'pausedTimer', any>>): void {
  if (options.logger !== undefined) {
    validate({
      name: 'logger',
      value: options.logger,
      valid: typeof options.logger?.options === 'object' && typeof options.logger?.log === 'function',
      expected: 'must be a ListrLogger'
    })
  }

  for (const name of ['timer', 'timestamp', 'pausedTimer'] as const) {
    const value = options[name]

    if (value !== undefined) {
      validate({
        name, value, valid: typeof value === 'object' && value !== null && 'field' in value, expected: 'must be an object with a field'
      })
    }
  }
}
