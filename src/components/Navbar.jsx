import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const IconBloodDrop = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 2C12 2 5 10.5 5 15a7 7 0 0 0 14 0C19 10.5 12 2 12 2zm0 18a5 5 0 0 1-5-5c0-3.07 3.5-8.5 5-10.8C13.5 6.5 17 11.93 17 15a5 5 0 0 1-5 5z" />
  </svg>
);
const IconMenu = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" />
  </svg>
);
const IconClose = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);
const IconSignOut = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" />
  </svg>
);
const IconReports = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
  </svg>
);

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/analyze', label: 'Analyze' },
    { to: '/about', label: 'About' },
    ...(user ? [{ to: '/reports', label: 'Reports' }] : []),
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdown(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSignOut = () => {
    signOut();
    setDropdown(false);
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header>
      <nav className="navbar" aria-label="Main navigation">
        <div className="navbar-inner">

          {/* Brand */}
          <NavLink to="/" className="navbar-brand" aria-label="MalariaNet home">
            <div className="logo-mark" aria-hidden="true">
              <IconBloodDrop />
            </div>
            <span className="brand-name">Malaria<span>Net</span></span>
          </NavLink>

          {/* Desktop links */}
          <ul className="nav-links" role="list">
            {navLinks.map(({ to, label }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="nav-right">
            {user ? (
              /* User avatar + dropdown */
              <div className="user-menu" ref={dropdownRef}>
                <button
                  className="avatar-btn"
                  onClick={() => setDropdown(!dropdownOpen)}
                  aria-label="User menu"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  <div className="avatar">{user.avatar}</div>
                  <span className="avatar-name">{user.name}</span>
                  <svg className={`avatar-chevron${dropdownOpen ? ' open' : ''}`} viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>

                {dropdownOpen && (
                  <div className="user-dropdown" role="menu">
                    <div className="dropdown-header">
                      <div className="dropdown-name">{user.name}</div>
                      <div className="dropdown-email">{user.email}</div>
                    </div>
                    <div className="dropdown-divider" />
                    <NavLink
                      to="/reports"
                      className="dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdown(false)}
                    >
                      <IconReports />
                      Past Reports
                    </NavLink>
                    <div className="dropdown-divider" />
                    <button
                      className="dropdown-item dropdown-signout"
                      role="menuitem"
                      onClick={handleSignOut}
                      type="button"
                    >
                      <IconSignOut />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Sign in button */
              <NavLink to="/signin" className="btn btn-primary btn-sm">
                Sign In
              </NavLink>
            )}

            {/* Mobile hamburger */}
            <button
              className="hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) => `mobile-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            {user ? (
              <button
                className="mobile-link mobile-signout"
                onClick={handleSignOut}
                type="button"
              >
                <IconSignOut />
                Sign Out
              </button>
            ) : (
              <NavLink
                to="/signin"
                className="mobile-link"
                onClick={() => setMenuOpen(false)}
              >
                Sign In
              </NavLink>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
