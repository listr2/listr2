import { ListrLogger } from './logger'

describe('ListrLogger', () => {
  it('should format a message with each of its arguments', () => {
    expect(new ListrLogger().splat('%s and %o', 'first', { second: 2 })).toBe('first and { second: 2 }')
  })
})
