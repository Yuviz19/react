import { Link, NavLink } from 'react-router';

export default function Header() {
  return (
    <header className="site-header">
      <nav className="site-nav">
        <div className="nav-container">
          <Link to="/" className="brand-link">
            <img
            src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
            className="brand-logo"
            alt="Logo"
            />
          </Link>

          <div className="auth-actions">
            <Link to="#" className="btn-login">
              Log in
            </Link>
            <Link to="#" className="btn-signup">
              Get started
            </Link>
          </div>

          <div className="nav-menu" id="mobile-menu-2">
            <ul className="nav-list">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive ? 'nav-link nav-link--active' : 'nav-link'
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    isActive ? 'nav-link nav-link--active' : 'nav-link'
                  }
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    isActive ? 'nav-link nav-link--active' : 'nav-link'
                  }
                >
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/github"
                  className={({ isActive }) =>
                    isActive ? 'nav-link nav-link--active' : 'nav-link'
                  }
                >
                  Github
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
