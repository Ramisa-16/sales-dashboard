export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="brand-mark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 17l5-6 4 3 6-8" />
              <path d="M15 6h4v4" />
            </svg>
          </span>
          <span className="brand-name">SalesScope</span>
        </div>

        <div className="nav-links">
          <a href="#" className="nav-link active">Dashboard</a>
          <a href="#" className="nav-link">Agents</a>
          <a href="#" className="nav-link">Reports</a>
          <a href="#" className="nav-link">Settings</a>
        </div>

        <div className="nav-actions">
          <span className="nav-avatar">SM</span>
          <span className="nav-user">Sales Manager</span>
        </div>
      </div>
    </nav>
  )
}
