import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { asset } from '../utils/assets';

const navItems = [
  { label: 'Home', to: '/#home' },
  { label: 'Business Lines', to: '/#business-lines' },
  { label: 'Products', to: '/#products' },
  { label: 'Solutions', to: '/#solutions' },
  { label: 'Partners', to: '/#partners' },
  { label: 'Highlights', to: '/highlights', page: true },
  { label: 'About', to: '/#about' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const onHighlights = location.pathname === '/highlights';

  const closeMenu = () => setOpen(false);

  return (
    <nav className="nav">
      <div className="wrap">
        <div className="brand">
          <Link to="/#home" onClick={closeMenu}>
            <span className="ph logo-ph">
              <img src={asset('images/image727x841.svg')} alt="Rises Analytics" width="100" height="116" />
            </span>
          </Link>
        </div>
        <div className={`navlinks${open ? ' open' : ''}`} id="navLinks">
          {navItems.map(({ label, to, page }) => (
            <Link
              key={label}
              to={to}
              onClick={closeMenu}
              style={page && onHighlights ? { color: 'var(--navy)' } : undefined}
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="nav-cta">
          <Link className="btn btn-outline" to="/#contact" onClick={closeMenu}>
            Talk to us
          </Link>
        </div>
        <button
          className="nav-toggle"
          id="navToggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen((prev) => !prev)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
