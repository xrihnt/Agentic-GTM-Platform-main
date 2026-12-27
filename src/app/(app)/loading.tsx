export default function AppLoading() {
  return (
    <div className="app-loading" role="status" aria-label="Loading page">
      <span className="sr-only">Loading page</span>
      <div className="app-loading-heading" aria-hidden="true">
        <span className="skeleton-block skeleton-kicker" />
        <span className="skeleton-block skeleton-title" />
        <span className="skeleton-block skeleton-description" />
      </div>
      <div className="app-loading-stats" aria-hidden="true">
        {[0, 1, 2, 3].map((item) => (
          <div className="app-loading-stat card" key={item}>
            <span className="skeleton-block skeleton-kicker" />
            <span className="skeleton-block skeleton-stat-value" />
            <span className="skeleton-block skeleton-stat-caption" />
          </div>
        ))}
      </div>
      <div className="app-loading-list" aria-hidden="true">
        {[0, 1, 2].map((item) => (
          <div className="app-loading-row card" key={item}>
            <span className="skeleton-block skeleton-avatar" />
            <div className="app-loading-row-copy">
              <span className="skeleton-block skeleton-row-title" />
              <span className="skeleton-block skeleton-row-description" />
              <span className="skeleton-block skeleton-row-meta" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
