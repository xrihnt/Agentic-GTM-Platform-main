import { getAccounts, getBrief, getCollectors, getMeta } from '../../lib/data'
import { MarketingSite } from '../../components/MarketingSite'
import { getSiteUrl } from '../../lib/site-url'

export default function HomePage() {
  const siteUrl = getSiteUrl()
  const brief = getBrief()
  const accounts = getAccounts()
  const collectors = getCollectors()
  const meta = getMeta()
  const firstEntry = brief.entries[0]
  const firstSignal = firstEntry?.overnight[0]
  const evidence = firstSignal?.event.evidence[0]
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Intent Watch',
        ...(siteUrl ? { url: siteUrl.href } : {}),
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Intent Watch',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        description:
          'Find B2B SaaS buying signals in public pricing, hiring, security and product pages. Verify each change against its source before prioritizing outreach.',
        featureList: [
          'Monitor public pricing, security, documentation, and hiring pages',
          'Trace signal evidence back to its public source',
          'Score account changes against an ideal customer profile',
          'Verify collector health before campaign approval',
        ],
        ...(siteUrl ? { url: siteUrl.href } : {}),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <MarketingSite
        accountCount={meta.targetCount}
        signalCount={meta.signalCount}
        verifiedSourceCount={meta.verifiedSourceCount}
        featuredSignal={
          firstEntry && firstSignal && evidence
            ? {
                targetId: firstEntry.account.targetId,
                name: firstEntry.account.name,
                domain: firstEntry.account.domain,
                score: firstEntry.account.score,
                signal: firstSignal.signalName,
                evidence: evidence.sentence,
                source: evidence.sourceUrl,
                evidenceCount: firstEntry.overnight.reduce((total, signal) => total + signal.event.evidence.length, 0),
                healthy: !firstEntry.hasBlockedEvidence,
              }
            : undefined
        }
        watchedAccountCount={accounts.length}
        collectorCount={collectors.length}
        healthyCollectorCount={collectors.filter((collector) => collector.state === 'HEALTHY' || collector.state === 'HEALED').length}
      />
    </>
  )
}
