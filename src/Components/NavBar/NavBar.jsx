
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Mail } from 'lucide-react';
import logo from '../../assets/logo.jpeg';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Music', path: '/music' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Join Us', path: '/join' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="container top-bar-content">
          <a href="mailto:runshowhedges@gmail.com">
            <Mail size={15} />
            runshowhedges@gmail.com
          </a>

          <span>Music unites. Voices inspire.</span>
        </div>
      </div>

      <nav className="navbar container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img src={logo} alt="IMO HORAL official logo" />
          <div className="brand-text">
            <h2>IMO CITY CHORAL <br/> AND OCHESTRA</h2>
            <span>A Non-Denominational Musical Ensemble</span>
          </div>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={({ isActive }) => isActive ? 'nav-link active-link' : 'nav-link'}
              end={link.path === '/'}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
