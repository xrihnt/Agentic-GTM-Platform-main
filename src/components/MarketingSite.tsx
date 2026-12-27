'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

interface FeaturedSignal {
  targetId: string
  name: string
  domain: string
  score: number
  signal: string
  evidence: string
  source: string
  evidenceCount: number
  healthy: boolean
}

interface MarketingSiteProps {
  accountCount: number
  signalCount: number
  verifiedSourceCount: number
  watchedAccountCount: number
  collectorCount: number
  healthyCollectorCount: number
  featuredSignal?: FeaturedSignal
}

export function MarketingSite({
  accountCount,
  signalCount,
  verifiedSourceCount,
  watchedAccountCount,
  collectorCount,
  healthyCollectorCount,
  featuredSignal,
}: MarketingSiteProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const root = document.body
    root.classList.add('reveal-ready')
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return () => root.classList.remove('reveal-ready')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )
    targets.forEach((target) => observer.observe(target))

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <main className="marketing">
      <header className="marketing-header">
        <div className="marketing-nav-wrap">
          <Link className="marketing-brand" href="/" aria-label="Intent Watch home" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>intent<span className="brand-watch">watch</span></span>
          </Link>

          <button
            type="button"
            className={`mobile-menu-toggle${menuOpen ? ' is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="marketing-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          <nav id="marketing-navigation" className={`marketing-nav${menuOpen ? ' is-open' : ''}`}>
            <a href="#product" onClick={closeMenu}>Product</a>
            <a href="#how-it-works" onClick={closeMenu}>How it works</a>
            <a href="#trust" onClick={closeMenu}>Trust & evidence</a>
          </nav>

          <div className="nav-actions">
            <Link href="/brief" className="nav-sign-in">Open workspace</Link>
            <Link href="/brief" className="button button-small button-light">
              View the brief <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </header>

      <section className="hero-section" aria-labelledby="hero-heading">
        <div className="hero-atmosphere" aria-hidden="true" />
        <ParticleField />
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <a className="release-note" href="#product">
            <span className="release-indicator" />
            PUBLIC-WEB SIGNAL INTELLIGENCE
            <span className="release-arrow" aria-hidden="true">↗</span>
          </a>
          <h1 id="hero-heading">
            Find B2B SaaS
            <br />
            <span>buying signals sooner.</span>
          </h1>
          <p className="hero-copy">
            Intent Watch monitors public pricing, hiring, security and product pages for buying
            signals. Each change links to its source so your team can prioritize outreach with evidence.
          </p>
          <div className="hero-actions">
            <Link href="/brief" className="button button-primary">
              Explore the morning brief <span aria-hidden="true">↗</span>
            </Link>
            <a href="#how-it-works" className="button button-ghost">
              See how it works <span className="play-icon" aria-hidden="true">▶</span>
            </a>
          </div>
          <div className="hero-proof">
            <span className="proof-check" aria-hidden="true">✓</span>
            Every claim traced to its source
            <span className="proof-divider" />
            Public data only
            <span className="proof-divider" />
            Approval before send
          </div>
        </div>
        <div className="hero-index" aria-hidden="true">
          <span>01</span>
          <span className="hero-index-line" />
          <span>04</span>
        </div>
        <a href="#product" className="scroll-cue">
          <span className="scroll-cue-line" />
          SCROLL TO EXPLORE
        </a>
      </section>

      <section className="signal-strip" aria-label="Workspace coverage">
        <span className="strip-label">BUILT FOR THE MOMENT BEFORE THE OUTREACH</span>
        <div className="strip-metrics">
          <div><strong>{formatMetric(accountCount || watchedAccountCount)}</strong><span>companies watched</span></div>
          <div><strong>{formatMetric(signalCount)}</strong><span>signal definitions</span></div>
          <div><strong>{formatMetric(verifiedSourceCount)}</strong><span>verified sources</span></div>
        </div>
      </section>

      <section id="product" className="product-section section-pad">
        <div className="section-heading reveal" data-reveal>
          <span className="eyebrow"><span className="eyebrow-dot" /> THE SIGNAL, WITH RECEIPTS</span>
          <h2>Know what changed.<br /><span>Know why it matters.</span></h2>
          <p>One clear view from the first public clue to the next best move—without asking your team to trust a black box.</p>
        </div>

        <div className="product-frame reveal" data-reveal="scale">
          <div className="product-window-bar">
            <div className="window-controls"><i /><i /><i /></div>
            <div className="window-address"><span className="lock-icon" aria-hidden="true">⌑</span> app.intentwatch.io / morning-brief</div>
            <span className="window-live"><i /> WORKSPACE PREVIEW</span>
          </div>
          <div className="product-app">
            <aside className="preview-sidebar">
              <div className="preview-logo"><span className="brand-mark small"><span /><span /><span /></span><span>intentwatch</span></div>
              <span className="preview-nav-label">WORKSPACE</span>
              <div className="preview-nav-item active"><span className="preview-nav-icon">◷</span> Morning brief <span className="preview-nav-count">01</span></div>
              <div className="preview-nav-item"><span className="preview-nav-icon">⌕</span> Find accounts</div>
              <div className="preview-nav-item"><span className="preview-nav-icon">⌘</span> Signal studio</div>
              <div className="preview-nav-item"><span className="preview-nav-icon">▦</span> Accounts</div>
              <div className="preview-nav-item"><span className="preview-nav-icon">⌁</span> Heal log</div>
              <div className="preview-health">
                <span className="preview-nav-label">SOURCE HEALTH</span>
                <div className="health-line"><i /> Collectors healthy <b>{healthyCollectorCount} / {collectorCount}</b></div>
                <div className="health-bars">{Array.from({ length: collectorCount }, (_, index) => <i key={index} className={index < healthyCollectorCount ? 'is-healthy' : 'is-unhealthy'} />)}</div>
              </div>
            </aside>
            <div className="preview-main">
              <div className="preview-topline">
                <div className="preview-crumb">INTENT WATCH <span>/</span> MORNING BRIEF</div>
                <div className="preview-date"><span className="preview-date-dot" /> TODAY’S SIGNALS</div>
              </div>
              <div className="preview-heading">
                <div>
                  <span className="preview-kicker">YOUR PUBLIC-WEB RADAR</span>
                  <h3>A new reason to reach out.</h3>
                  <p>Recent account changes, ranked by fit. Every claim has a source.</p>
                </div>
                <Link href="/brief" className="preview-open">Open full brief <span>↗</span></Link>
              </div>
              <div className="preview-stats">
                <div><span>ACCOUNTS MOVED</span><strong>{featuredSignal ? '01' : '—'}</strong><small>since last check</small></div>
                <div><span>CITED FACTS</span><strong>{featuredSignal ? String(featuredSignal.evidenceCount).padStart(2, '0') : '—'}</strong><small>source-linked</small></div>
                <div><span>SOURCE HEALTH</span><strong className={featuredSignal?.healthy ? 'status-good' : 'status-review'}><i /> {featuredSignal ? (featuredSignal.healthy ? 'Healthy' : 'Review') : (collectorCount > 0 && healthyCollectorCount === collectorCount ? 'Healthy' : 'Monitoring')}</strong><small>approval gate active</small></div>
              </div>
              <article className="preview-signal-card">
                {featuredSignal ? (
                  <>
                    <div className="preview-score"><strong>{featuredSignal.score}</strong><span>FIT SCORE</span><i style={{ width: `${Math.min(100, featuredSignal.score)}%` }} /></div>
                    <div className="preview-signal-body">
                      <div className="preview-company-row">
                        <div className="company-avatar">{featuredSignal.name.slice(0, 1)}</div>
                        <div className="company-title"><strong>{featuredSignal.name}</strong><span>{featuredSignal.domain}</span></div>
                        <span className="signal-pill"><i /> SIGNAL DETECTED</span>
                      </div>
                      <div className="preview-signal-name">{featuredSignal.signal}</div>
                      <p className="preview-evidence">“{featuredSignal.evidence}”</p>
                      <a className="preview-source" href={featuredSignal.source} target="_blank" rel="noopener noreferrer">
                        <span className="source-check">✓</span> SOURCE VERIFIED <span>↗</span>
                      </a>
                    </div>
                    <Link href={`/accounts/${featuredSignal.targetId}`} className="preview-next">
                      <span>Review account</span><span aria-hidden="true">→</span>
                    </Link>
                  </>
                ) : (
                  <div className="preview-empty">
                    <span className="preview-empty-icon">⌕</span>
                    <strong>No new signals in the latest brief</strong>
                    <span>When a watched page changes, its evidence appears here.</span>
                  </div>
                )}
              </article>
              <div className="preview-footnote"><span>◈</span> Claims are blocked from campaign approval when a source is unhealthy.</div>
            </div>
          </div>
        </div>
        <div className="product-caption reveal" data-reveal="right">
          <span>01 / MORNING BRIEF</span>
          <span>From public change to a sales-ready reason to reach out.</span>
          <Link href="/brief">Explore the live workspace <span>↗</span></Link>
        </div>
      </section>

      <section className="capabilities-section section-pad">
        <div className="capabilities-intro reveal" data-reveal="left">
          <span className="eyebrow"><span className="eyebrow-dot" /> SIGNAL, NOT NOISE</span>
          <h2>Intent doesn’t live<br />in a vendor’s <span>database.</span></h2>
          <p>It’s hiding in the changes companies publish themselves. Intent Watch keeps an eye on those changes, so your team can show up with context—not another cold guess.</p>
          <Link href="/discover" className="text-link">See the account discovery flow <span>↗</span></Link>
        </div>
        <div className="capability-stack">
          <article className="capability-row reveal" data-reveal="right">
            <div className="capability-number">01</div>
            <div className="capability-content">
              <div className="capability-icon violet-icon"><span>⌁</span></div>
              <div><h3>Watch the first-party web</h3><p>Pricing pages, trust centers, public docs, job boards and feeds—collected through the right adapter for each source.</p></div>
            </div>
            <span className="capability-arrow">↗</span>
          </article>
          <article className="capability-row reveal" data-reveal="right">
            <div className="capability-number">02</div>
            <div className="capability-content">
              <div className="capability-icon cyan-icon"><span>⌕</span></div>
              <div><h3>Every claim carries its proof</h3><p>Evidence links back to the public page and observation that produced it. No orphaned AI copy in a rep’s inbox.</p></div>
            </div>
            <span className="capability-arrow">↗</span>
          </article>
          <article className="capability-row reveal" data-reveal="right">
            <div className="capability-number">03</div>
            <div className="capability-content">
              <div className="capability-icon green-icon"><span>⤴</span></div>
              <div><h3>Repair carefully, verify first</h3><p>When a page drifts, collectors enter a reviewable repair loop. Previews are checked against the field contract before approval.</p></div>
            </div>
            <span className="capability-arrow">↗</span>
          </article>
        </div>
      </section>

      <section id="how-it-works" className="workflow-section section-pad">
        <div className="workflow-heading reveal" data-reveal>
          <span className="eyebrow"><span className="eyebrow-dot" /> FROM PAGE TO PIPELINE</span>
          <h2>One signal. A complete<br /><span>chain of evidence.</span></h2>
        </div>
        <div className="workflow-grid">
          <div className="workflow-steps">
            <article className="workflow-step reveal" data-reveal>
              <span className="workflow-step-number">01</span>
              <div className="workflow-step-copy"><h3>Describe what matters</h3><p>Choose a signal template or write what to watch in plain English. That definition drives extraction and healing.</p></div>
              <span className="workflow-step-state">SIGNAL STUDIO</span>
            </article>
            <article className="workflow-step reveal" data-reveal>
              <span className="workflow-step-number">02</span>
              <div className="workflow-step-copy"><h3>Catch the change</h3><p>Public sources are checked, snapshots compared, and matching changes scored against your ideal customer profile.</p></div>
              <span className="workflow-step-state">MONITOR · COMPARE · SCORE</span>
            </article>
            <article className="workflow-step reveal" data-reveal>
              <span className="workflow-step-number">03</span>
              <div className="workflow-step-copy"><h3>Act with receipts</h3><p>Review the account, inspect its citations, then build a campaign. Unhealthy sources hold the approval gate closed.</p></div>
              <span className="workflow-step-state">REVIEW · APPROVE · SEND</span>
            </article>
          </div>
          <div className="workflow-visual reveal" data-reveal="scale" aria-label="Signal workflow illustration">
            <div className="workflow-visual-glow" />
            <div className="workflow-orbit orbit-outer" />
            <div className="workflow-orbit orbit-inner" />
            <div className="workflow-core"><span className="brand-mark"><span /><span /><span /></span><span>INTENT<br />WATCH</span></div>
            <div className="orbit-node node-top"><span>↗</span><small>PUBLIC PAGE</small></div>
            <div className="orbit-node node-right"><span>⌁</span><small>CHANGE</small></div>
            <div className="orbit-node node-bottom"><span>✓</span><small>EVIDENCE</small></div>
            <div className="orbit-node node-left"><span>◎</span><small>CAMPAIGN</small></div>
            <span className="visual-coordinate coordinate-top">SIGNAL FLOW / 01</span>
            <span className="visual-coordinate coordinate-bottom">VERIFIED AT THE SOURCE</span>
          </div>
        </div>
      </section>

      <section id="trust" className="trust-section section-pad">
        <div className="trust-panel reveal" data-reveal="scale">
          <div className="trust-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> TRUST IS A PRODUCT FEATURE</span>
            <h2>Broken sources<br />should stop the send.</h2>
            <p>A scraper can return a successful response and still bring back empty fields. Intent Watch checks the data itself—and keeps campaigns gated until a repair preview meets the signal’s contract.</p>
            <Link href="/heal" className="text-link">See the healing and approval log <span>↗</span></Link>
          </div>
          <div className="trust-diagram">
            <div className="trust-diagram-head"><span>SOURCE HEALTH</span><span className="health-healthy"><i /> VERIFIED</span></div>
            <div className="health-status-row"><span className="health-check">✓</span><span><b>Public page changed</b><small>Collector output compared to baseline</small></span><i className="row-state">DETECTED</i></div>
            <div className="health-status-row"><span className="health-check">✓</span><span><b>Required fields present</b><small>Preview checked against signal contract</small></span><i className="row-state">PASSED</i></div>
            <div className="health-status-row is-gated"><span className="health-lock">⌑</span><span><b>Campaign approval</b><small>Only enabled after source verification</small></span><i className="row-state">GATED</i></div>
            <div className="trust-diagram-foot"><span>◈</span> Public data only <span className="trust-divider" /> No personal data collection</div>
          </div>
        </div>
      </section>

      <section className="closing-section section-pad">
        <div className="closing-content reveal" data-reveal>
          <span className="eyebrow"><span className="eyebrow-dot" /> THE NEXT MOVE IS YOURS</span>
          <h2>Make the first move<br /><span>feel like the right one.</span></h2>
          <p>Start with the evidence your team already wishes it had.</p>
          <Link href="/brief" className="button button-primary">
            Open Intent Watch <span aria-hidden="true">↗</span>
          </Link>
          <span className="closing-note">No sign-in flow is configured in this demo workspace.</span>
        </div>
        <div className="closing-glow" aria-hidden="true" />
      </section>

      <footer className="marketing-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Link className="marketing-brand" href="/">
              <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
              <span>intent<span className="brand-watch">watch</span></span>
            </Link>
            <p>Know what changed.<br />Know why it matters.</p>
          </div>
          <div className="footer-column"><span>PRODUCT</span><Link href="/brief">Morning brief</Link><Link href="/studio">Signal studio</Link><Link href="/discover">Find accounts</Link></div>
          <div className="footer-column"><span>WORKSPACE</span><Link href="/accounts">Accounts</Link><Link href="/heal">Heal log</Link><Link href="/integrations">Integrations</Link></div>
          <div className="footer-column"><span>EXPLORE</span><a href="#product">Product overview</a><a href="#how-it-works">How it works</a><a href="#trust">Trust & evidence</a></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Intent Watch</span>
          <span>Public signals. Verifiable evidence. Better timing.</span>
          <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  )
}

function formatMetric(value: number) {
  return value > 0 ? value.toLocaleString('en-US') : '—'
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return
    const pointerTarget = canvas.parentElement
    if (!pointerTarget) return

    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointerPreference = window.matchMedia('(pointer: coarse)')
    let frame = 0
    let width = 0
    let height = 0
    let pixelRatio = 1
    let particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number }> = []
    let pointer = { x: -1000, y: -1000 }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      width = bounds.width
      height = bounds.height
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      const count = width < 720 ? 28 : Math.min(72, Math.floor(width / 18))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        radius: Math.random() * 1.1 + 0.5,
      }))
      draw()
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      const glow = context.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 210)
      glow.addColorStop(0, 'rgba(183, 210, 194, 0.055)')
      glow.addColorStop(1, 'rgba(183, 210, 194, 0)')
      context.fillStyle = glow
      context.fillRect(0, 0, width, height)

      particles.forEach((particle, index) => {
        if (!motionPreference.matches && !pointerPreference.matches) {
          const dx = particle.x - pointer.x
          const dy = particle.y - pointer.y
          const distance = Math.hypot(dx, dy)
          if (distance < 110 && distance > 0) {
            particle.x += (dx / distance) * 0.12
            particle.y += (dy / distance) * 0.12
          }
          particle.x += particle.vx
          particle.y += particle.vy
          if (particle.x < 0 || particle.x > width) particle.vx *= -1
          if (particle.y < 0 || particle.y > height) particle.vy *= -1
        }

        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fillStyle = 'rgba(215, 230, 220, 0.52)'
        context.fill()

        for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
          const other = particles[otherIndex]!
          const distance = Math.hypot(particle.x - other.x, particle.y - other.y)
          if (distance < 112) {
            context.beginPath()
            context.moveTo(particle.x, particle.y)
            context.lineTo(other.x, other.y)
            context.strokeStyle = `rgba(183, 210, 194, ${0.1 * (1 - distance / 112)})`
            context.lineWidth = 0.7
            context.stroke()
          }
        }
      })
    }

    const animate = () => {
      draw()
      frame = window.requestAnimationFrame(animate)
    }
    const movePointer = (event: PointerEvent) => {
      const bounds = pointerTarget.getBoundingClientRect()
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
    }
    const clearPointer = () => {
      pointer = { x: -1000, y: -1000 }
    }

    resize()
    if (!motionPreference.matches && !pointerPreference.matches) {
      frame = window.requestAnimationFrame(animate)
    }
    window.addEventListener('resize', resize)
    pointerTarget.addEventListener('pointermove', movePointer, { passive: true })
    pointerTarget.addEventListener('pointerleave', clearPointer)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      pointerTarget.removeEventListener('pointermove', movePointer)
      pointerTarget.removeEventListener('pointerleave', clearPointer)
    }
  }, [])

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />
}
