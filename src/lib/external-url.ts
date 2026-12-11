export function isSafeExternalHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value !== value.trim()) return false

  try {
    const url = new URL(value)
    const hostname = url.hostname.toLowerCase()

    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !hostname.startsWith('[') &&
      !/^\d{1,3}(?:\.\d{1,3}){3}$/.test(hostname) &&
      hostname.includes('.') &&
      !hostname.endsWith('.localhost') &&
      !hostname.endsWith('.local') &&
      !hostname.endsWith('.internal') &&
      !hostname.endsWith('.test')
    )
  } catch {
    return false
  }
}
