'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { CollectorView, Meta } from '../lib/data'

const NAV = [
  { icon: 'brief', href: '/brief', label: 'Morning Brief' },
  { icon: 'discover', href: '/discover', label: 'Find Accounts' },
  { icon: 'studio', href: '/studio', label: 'Signal Studio' },
  { icon: 'accounts', href: '/accounts', label: 'Accounts' },
  { icon: 'integrations', href: '/integrations', label: 'Integrations' },
  { icon: 'heal', href: '/heal', label: 'Heal Log' },
  { icon: 'dashboard', href: '/dashboard', label: 'Dashboard' },
] as const

const HEALTH_COLOR: Record<string, string> = {
  HEALTHY: '#86b99a',
  HEALED: '#86b99a',
  DEGRADED: '#8993a3',
  HEALING: '#aeb8c8',
  VERIFYING: '#aeb8c8',
  QUARANTINED: '#d17d89',
  UNKNOWN: 'rgba(160,169,186,.3)',
}

export function Sidebar({
  collectors,
  meta,
  badges = {},
}: {
  collectors: CollectorView[]
  meta: Meta
  badges?: Record<string, string | number>
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [pendingHref, setPendingHref] = useState<string | null>(null)
  const healthy = collectors.filter((c) => c.state === 'HEALTHY' || c.state === 'HEALED').length

  useEffect(() => {
    setPendingHref(null)
  }, [pathname])

  return (
    <aside className="app-sidebar">
      <Link href="/brief" className="app-brand">
        <span className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 20 20" fill="none">
            <path d="M4 14V9m4 5V5m4 9v-3m4 3V7" />
          </svg>
        </span>
        <span className="brand-copy">
          <span className="brand-name">Intent Watch</span>
          <span className="brand-caption">GTM signals</span>
        </span>
      </Link>

      <nav
        className="app-navigation"
        aria-busy={pendingHref !== null}
      >
        {NAV.map((item) => {
          const isCurrent = pathname === item.href || pathname.startsWith(`${item.href}/`)
          const isPending = pendingHref === item.href
          const selected = pendingHref === null ? isCurrent : isPending
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent ? 'page' : undefined}
              aria-busy={isPending}
              data-pending={isPending || undefined}
              data-selected={selected || undefined}
              onClick={(event) => {
                const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey
                if (event.button === 0 && !modified && !isCurrent) setPendingHref(item.href)
              }}
              onMouseEnter={() => router.prefetch(item.href)}
              onFocus={() => router.prefetch(item.href)}
            >
              <NavIcon name={item.icon} />
              <span className="nav-link-label">{item.label}</span>
              {badges[item.href] !== undefined && (
                <span className="nav-badge mono">
                  {badges[item.href]}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="app-sidebar-footer">
        <div className="collector-summary">
          <span className="sidebar-section-label mono">Source health</span>
          <span className="collector-count mono tnum" aria-label={`${healthy} of ${collectors.length} healthy`}>
            {collectors.length === 0 ? '—' : `${healthy}/${collectors.length}`}
          </span>
        </div>
        <div className="collector-bars" aria-label={`${healthy} of ${collectors.length} collectors healthy`}>
          {collectors.length === 0 ? (
            <span className="collector-empty">No sources yet</span>
          ) : (
            collectors.map((c) => (
              <span
                key={c.collectorId}
                title={`${c.key} · ${c.state}`}
                className="collector-segment"
                style={{ background: HEALTH_COLOR[c.state] ?? HEALTH_COLOR.UNKNOWN }}
                aria-hidden="true"
              />
            ))
          )}
        </div>

        <div className="sidebar-profile">
          <span className="profile-avatar">X</span>
          <span className="profile-copy">
            <span className="profile-name">Xrihnt</span>
            <span className="profile-detail">{meta.targetCount} accounts watched</span>
          </span>
        </div>
      </div>
    </aside>
  )
}

function NavIcon({ name }: { name: (typeof NAV)[number]['icon'] }) {
  return (
    <svg className="nav-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {name === 'brief' && (
        <>
          <path d="M6 3.75h5.5L16 8.2v8.05H6z" />
          <path d="M11.5 3.75V8.2H16M8.5 11h5M8.5 13.8h5" />
        </>
      )}
      {name === 'discover' && (
        <>
          <circle cx="8.5" cy="8.5" r="4.75" />
          <path d="m12 12 4.25 4.25" />
        </>
      )}
      {name === 'studio' && <path d="M3 10h3l2-5 3.5 10 2-5H17" />}
      {name === 'accounts' && (
        <>
          <circle cx="8" cy="7" r="2.75" />
          <path d="M3.5 16c.5-2.3 2-3.5 4.5-3.5s4 1.2 4.5 3.5M14 5.5a2.5 2.5 0 0 1 0 4.75m1 2c1.2.45 1.9 1.7 2.1 3.75" />
        </>
      )}
      {name === 'integrations' && (
        <>
          <path d="M7.5 12.5 6 14a2.5 2.5 0 0 1-3.5-3.5l3-3A2.5 2.5 0 0 1 9 7.5M12.5 7.5 14 6a2.5 2.5 0 0 1 3.5 3.5l-3 3A2.5 2.5 0 0 1 11 12.5M7 13l6-6" />
        </>
      )}
      {name === 'heal' && (
        <>
          <path d="M16 8a6.5 6.5 0 0 0-11.5-2L3 8m0 0V4.5M3 8h3.5M4 12a6.5 6.5 0 0 0 11.5 2L17 12m0 0v3.5M17 12h-3.5" />
        </>
      )}
      {name === 'dashboard' && (
        <>
          <rect x="3.5" y="3.5" width="5.5" height="5.5" rx="1" />
          <rect x="11" y="3.5" width="5.5" height="3.5" rx="1" />
          <rect x="11" y="9.5" width="5.5" height="7" rx="1" />
          <rect x="3.5" y="11" width="5.5" height="5.5" rx="1" />
        </>
      )}
    </svg>
  )
}
