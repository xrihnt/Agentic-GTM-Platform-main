export function getSiteUrl(): URL | undefined {
  const configuredUrl = process.env.SITE_URL?.trim()
  if (!configuredUrl) return undefined

  const siteUrl = new URL(configuredUrl)
  const isLocalhost = siteUrl.hostname === 'localhost' || siteUrl.hostname === '127.0.0.1'

  if (siteUrl.protocol !== 'https:' && !(isLocalhost && siteUrl.protocol === 'http:')) {
    throw new Error('SITE_URL must use HTTPS, except for localhost development.')
  }

  if (siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash) {
    throw new Error('SITE_URL must be the site origin without a path, query, or fragment.')
  }

  return siteUrl
}
