/**
 * Formats a number of bytes in decimal units, such as `3.4 MB`, for the `unit` of a progress bar.
 */
export function parseBytes(bytes: number): string {
  const units = ['B', 'kB', 'MB', 'GB', 'TB', 'PB']
  let value = bytes
  let index = 0

  while (Math.round(Math.abs(value)) >= 1000 && index < units.length - 1) {
    value /= 1000
    index++
  }

  return `${index > 0 && Math.abs(value) < 10 ? value.toFixed(1) : Math.round(value)} ${units[index]}`
}
