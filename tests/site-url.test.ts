import { afterEach, describe, expect, it } from 'vitest'
import robots from '../src/app/robots'
import sitemap from '../src/app/sitemap'
import { getSiteUrl } from '../src/lib/site-url'

const originalEnvironment = {
  siteUrl: process.env.SITE_URL,
  vercel: process.env.VERCEL,
  vercelProjectProductionUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL,
}

afterEach(() => {
  if (originalEnvironment.siteUrl === undefined) delete process.env.SITE_URL
  else process.env.SITE_URL = originalEnvironment.siteUrl

  if (originalEnvironment.vercel === undefined) delete process.env.VERCEL
  else process.env.VERCEL = originalEnvironment.vercel

  if (originalEnvironment.vercelProjectProductionUrl === undefined) {
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL
  } else {
    process.env.VERCEL_PROJECT_PRODUCTION_URL = originalEnvironment.vercelProjectProductionUrl
  }
})

describe('SEO site URL', () => {
  it('publishes the production origin in the sitemap and robots file on Vercel', () => {
    delete process.env.SITE_URL
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL
    process.env.VERCEL = '1'

    expect(sitemap()).toEqual([
      {
        url: 'https://agentic-gtm-platform-main.vercel.app/',
        changeFrequency: 'monthly',
        priority: 1,
      },
    ])
    expect(robots()).toMatchObject({
      sitemap: 'https://agentic-gtm-platform-main.vercel.app/sitemap.xml',
    })
  })

  it('prefers the Vercel production domain and an explicit SITE_URL override', () => {
    delete process.env.SITE_URL
    process.env.VERCEL = '1'
    process.env.VERCEL_PROJECT_PRODUCTION_URL = 'intent-watch.example'
    expect(getSiteUrl()?.origin).toBe('https://intent-watch.example')

    process.env.SITE_URL = 'https://www.intent-watch.example'
    process.env.VERCEL_PROJECT_PRODUCTION_URL = 'ignored when SITE_URL is set'
    expect(getSiteUrl()?.origin).toBe('https://www.intent-watch.example')
  })

  it('does not set a production canonical origin for local development', () => {
    delete process.env.SITE_URL
    delete process.env.VERCEL
    delete process.env.VERCEL_PROJECT_PRODUCTION_URL

    expect(getSiteUrl()).toBeUndefined()
  })
})
