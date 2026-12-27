const defaultVercelOrigin = 'https://agentic-gtm-platform-main.vercel.app'

export function getSiteUrl(): URL | undefined {
  const configuredUrl = process.env.SITE_URL?.trim()
  let siteUrlValue = configuredUrl

  if (!siteUrlValue && process.env.VERCEL === '1') {
    const vercelProjectUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
    siteUrlValue = vercelProjectUrl
      ? new URL(
          vercelProjectUrl.includes('://') ? vercelProjectUrl : `https://${vercelProjectUrl}`,
        ).origin
      : defaultVercelOrigin
  }

  if (!siteUrlValue) return undefined

  const siteUrl = new URL(siteUrlValue)
  const isLocalhost = siteUrl.hostname === 'localhost' || siteUrl.hostname === '127.0.0.1'

  if (siteUrl.protocol !== 'https:' && !(isLocalhost && siteUrl.protocol === 'http:')) {
    throw new Error('SITE_URL must use HTTPS, except for localhost development.')
  }

  if (siteUrl.pathname !== '/' || siteUrl.search || siteUrl.hash) {
    throw new Error('SITE_URL must be the site origin without a path, query, or fragment.')
  }

  return siteUrl
}
