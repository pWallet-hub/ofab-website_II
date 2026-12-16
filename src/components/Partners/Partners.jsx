/* eslint-disable react/prop-types */
import './Partner.css';

const Partner = ({ logo, name, link, className = '' }) => {
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className={`partner ${className}`}>
      <img src={logo} alt={`${name} logo`} className="partner-logo" />
      <span className="partner-name">{name}</span>
    </a>
  );
};

export default Partner;