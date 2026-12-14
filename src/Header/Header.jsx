// Header.jsx
import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar'
import { Menu, ArrowRight } from "lucide-react";
import image from "../assets/ofab_new.jpg";

import './Header.css';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/who-we-are', label: 'About Us' },
  { path: '/activities', label: 'Activities' },
  { path: '/News', label: 'News' },
  { path: '/media', label: 'Gallery' },
  { path: '/register', label: 'OMAs' },
];

function Header() {
  const [sidebarOpener, setSidebarOpener] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';
  const headerState = isHome && !isScrolled ? 'transparent' : 'solid';

  const handleMenuClick = () => {
    setSidebarOpener(!sidebarOpener);
  }

  // Smooth-scroll to the Contact section on Home (navigate there first if needed)
  const handleContactClick = (e) => {
    e.preventDefault();
    const scrollToContact = () => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };
    if (isHome) {
      scrollToContact();
    } else {
      navigate('/');
      setTimeout(scrollToContact, 400);
    }
  };

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close sidebar when route changes
  useEffect(() => {
    setSidebarOpener(false);
  }, [location]);

  return (
    <header className={`modern-header ${headerState}`}>
      <div className='main-nav'>
        <div className='nav-container'>
          {/* Logo */}
          <div className='logo-section'>
            <Link to="/" className='logo-link'>
              <img src={image} alt="OFAB Rwanda" className='logo-image' />
              <div className='logo-text'>
                <span className='logo-title'>Open Forum on Agricultural <br />Biotechnology</span>
                <span className='logo-subtitle'>(OFAB RWANDA) CHAPTER</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className='desktop-nav'>
            <ul className='nav-menu'>
              {navLinks.map((item) => (
                <li className='nav-item' key={item.path}>
                  <Link
                    to={item.path}
                    className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right side: Contact button + menu button */}
          <div className='header-actions'>
            <a href='/#contact' className='header-contact-btn' onClick={handleContactClick}>
              Contact Us
              <span className='header-contact-icon'><ArrowRight size={18} /></span>
            </a>

            <button
              className='mobile-menu-btn'
              onClick={handleMenuClick}
              aria-label='Open menu'
            >
              <Menu />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      {sidebarOpener && (
        <Sidebar
          setSidebarOpen={setSidebarOpener}
          className={sidebarOpener ? 'open' : ''}
        />
      )}
    </header>
  );
}

export default Header;