import { Link } from 'react-router-dom';
import './Footer.css';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import labo from '../assets/labo.jpg';
import harvest from '../assets/harvest.jpg';
import green from '../assets/green.jpg';
import group from '../assets/group.jpg';
import award2024 from '../assets/award-2024.jpg';
import empower from '../assets/empower.jpg';
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube
} from 'react-icons/fa';

const feedImages = [
  labo,
  harvest,
  green,
  group,
  award2024,
  empower
];

const mainPagesLeft = [
  { path: '/', label: 'Home' },
  { path: '/who-we-are', label: 'About' },
  { path: '/activities', label: 'Activities' },
  { path: '/News', label: 'News' },
  { path: '/media', label: 'Gallery' }
];

const mainPagesRight = [
  { path: '/omas', label: 'OMAS 2025' },
  { path: '/privacy', label: 'Privacy Policy' },
  { path: '/terms', label: 'Terms of Service' },
  { path: '/admin/login', label: 'Admin' }
];

const programs = [
  { path: '/capacity', label: 'Capacity Building' },
  { path: '/youth', label: 'Youth Empowerment' },
  { path: '/activities', label: 'Field Visits' },
  { path: '/News', label: 'Media Awards' },
  { path: '/media', label: 'Public Outreach' }
];

const socials = [
  { href: 'https://facebook.com', Icon: FaFacebookF, label: 'Facebook' },
  { href: 'https://twitter.com/OfabRwanda', Icon: FaTwitter, label: 'Twitter' },
  { href: 'https://www.linkedin.com/company/ofab-rwanda/', Icon: FaLinkedin, label: 'LinkedIn' },
  { href: 'https://instagram.com', Icon: FaInstagram, label: 'Instagram' },
  { href: 'https://youtube.com', Icon: FaYoutube, label: 'YouTube' }
];

const Leaves = ({ flip = false }) => (
  <svg
    className={`ft-leaves ${flip ? 'ft-leaves-right' : 'ft-leaves-left'}`}
    viewBox="0 0 300 500"
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
  >
    <g fill="currentColor" stroke="currentColor">
      <path d="M150 500 C150 380 120 280 200 150 C230 100 250 50 270 0" fill="none" strokeWidth="3" />
      <path d="M150 500 C140 400 90 340 60 300" fill="none" strokeWidth="3" />
      <ellipse cx="130" cy="75" rx="22" ry="50" transform="rotate(-20 130 75)" stroke="none" />
      <ellipse cx="235" cy="45" rx="22" ry="45" transform="rotate(30 235 45)" stroke="none" />
      <ellipse cx="95" cy="160" rx="20" ry="48" transform="rotate(-15 95 160)" stroke="none" />
      <ellipse cx="220" cy="140" rx="48" ry="20" transform="rotate(-25 220 140)" stroke="none" />
      <ellipse cx="185" cy="260" rx="20" ry="48" transform="rotate(15 185 260)" stroke="none" />
      <ellipse cx="85" cy="330" rx="22" ry="52" transform="rotate(-20 85 330)" stroke="none" />
      <ellipse cx="60" cy="440" rx="22" ry="50" transform="rotate(-10 60 440)" stroke="none" />
    </g>
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="ft">
      <Leaves />
      <Leaves flip />

      <div className="ft-inner">
        <div className="ft-grid">
          {/* Main Pages */}
          <div className="ft-col">
            <h4 className="ft-title">Main Pages</h4>
            <div className="ft-pages">
              <ul className="ft-list">
                {mainPagesLeft.map((l) => (
                  <li key={l.label}>
                    <Link to={l.path} className="ft-link">{l.label}</Link>
                  </li>
                ))}
              </ul>
              <ul className="ft-list">
                {mainPagesRight.map((l) => (
                  <li key={l.label}>
                    <Link to={l.path} className="ft-link">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Our Programs */}
          <div className="ft-col">
            <h4 className="ft-title">Our Programs</h4>
            <ul className="ft-list">
              {programs.map((l) => (
                <li key={l.label}>
                  <Link to={l.path} className="ft-link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div className="ft-col">
            <h4 className="ft-title">Get In Touch</h4>
            <ul className="ft-contact">
              <li>
                <Phone className="ft-contact-icon" />
                <a href="tel:+250788772201" className="ft-link">+250 788 772 201</a>
              </li>
              <li>
                <Mail className="ft-contact-icon" />
                <a href="mailto:ofabrwanda@gmail.com" className="ft-link">ofabrwanda@gmail.com</a>
              </li>
              <li>
                <MapPin className="ft-contact-icon" />
                <span className="ft-link">Rubirizi, Kigali, Rwanda</span>
              </li>
            </ul>
            <div className="ft-connect">
              <span className="ft-connect-label">Connect:</span>
              <div className="ft-socials">
                {socials.map(({ href, Icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Instagram Feeds */}
          <div className="ft-col">
            <h4 className="ft-title">Instagram Feeds</h4>
            <div className="ft-feed">
              {feedImages.map((src, i) => (
                <a key={i} href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                  <img src={src} alt={`Instagram post ${i + 1}`} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <div className="ft-bottom-links">
            <Link to="/privacy" className="ft-link">Privacy Policy</Link>
            <Link to="/terms" className="ft-link">Terms of Service</Link>
          </div>
          <p className="ft-copy">
            Copyright &amp; Design by <strong>OFAB Rwanda</strong> - {currentYear}
          </p>
        </div>
      </div>

      <span className="ft-dot" aria-hidden="true" />
      <button className="ft-top" onClick={scrollTop} aria-label="Scroll to top">
        <ArrowUp size={20} />
      </button>
    </footer>
  );
};

export default Footer;