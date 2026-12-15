/* eslint-disable react/prop-types */
import './SuccessStoryCard.css';
import { FaArrowRight, FaBookmark, FaUsers } from 'react-icons/fa';

const SuccessStoryCard = ({ story, className = '', style }) => {
  const handleClick = () => {
    if (story.link) {
      window.open(story.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className={`story-card ${className}`.trim()}
      style={style}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      aria-label={`Read more about ${story.title}`}
    >
      <div className="story-media">
        <img className="story-img" src={story.image} alt={story.title} />
        <div className="story-meta">
          <span><FaUsers aria-hidden="true" /> OFAB Rwanda</span>
          <span><FaBookmark aria-hidden="true" /> Success Story</span>
        </div>
      </div>
      <div className="success-card-content">
        <h2>{story.title}</h2>
        <p>{story.description}</p>
      </div>
      <div className="story-footer" aria-hidden="true">
        <span>OFAB Rwanda</span>
        <span className="read-more">Read Story <FaArrowRight /></span>
      </div>
    </div>
  );
};

export default SuccessStoryCard;