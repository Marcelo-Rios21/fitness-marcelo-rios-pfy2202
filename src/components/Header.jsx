export default function Header({ view, onNavigate }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="brand">
          <span className="brand-name">FITNESS</span>
          <span className="brand-caption">
            Seguimiento de entrenamientos
          </span>
        </div>

        <nav className="navigation" aria-label="Navegación principal">
          <button
            type="button"
            className={`nav-button ${view !== 'plan' ? 'active' : ''}`}
            onClick={() => onNavigate('catalog')}
          >
            Entrenamientos
          </button>

          <button
            type="button"
            className={`nav-button ${view === 'plan' ? 'active' : ''}`}
            onClick={() => onNavigate('plan')}
          >
            Mi plan
          </button>
        </nav>
      </div>
    </header>
  )
}
