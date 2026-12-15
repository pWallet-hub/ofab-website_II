// import { Link } from 'react-router-dom';
// import './BlogCard.css'; // Import the CSS file
// import BlogPost from '../BlogPost/BlogPost';

// function BlogCard({ image, date, title, excerpt, link, id }) {
//   return (
//     <div className='blog-card-container'>
      
//     <div className='blog-card'>
//       <img src={image} alt={title} className='blog-card-img' />
//       <div className='blog-card-content'>
//         <span className='blog-card-date'>{date}</span>
//         <h2 className='blog-card-title'>{title}</h2>
//         <p className='blog-card-excerpt'>{excerpt}</p>
//         <Link to={link} className='blog-card-readmore'>Read more</Link>
//       </div>
//     </div>
//     </div>
//   );
// }

// export default BlogCard;

// BlogCard.jsx
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { FaArrowRight, FaCalendarAlt, FaUser } from 'react-icons/fa';
import './BlogCard.css';

function BlogCard({ image, date, title, excerpt, link, author, variant = 'default', className = '', style }) {
  const isLatestCard = variant === 'latest';
  const formattedDate = date
    ? new Date(date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : '';

  return (
    <div className={`blog-card ${isLatestCard ? 'blog-card-latest' : ''} ${className}`.trim()} style={style}>
      <div className={`blog-card-images${isLatestCard ? ' blog-card-latest-image' : ''}`}>
        <img src={image} alt={title} className='blog-card-img' />
      </div>
      {isLatestCard ? (
        <div className='blog-card-latest-content'>
          <div className='blog-card-latest-meta'>
            {formattedDate && <span><FaCalendarAlt aria-hidden='true' />{formattedDate}</span>}
            {author && <span><FaUser aria-hidden='true' />{author}</span>}
          </div>
          <h2 className='blog-card-latest-title'>{title}</h2>
          {excerpt && <p className='blog-card-latest-excerpt'>{excerpt}</p>}
          <Link to={link} className='blog-card-latest-readmore'>
            Read More
            <FaArrowRight aria-hidden='true' />
          </Link>
        </div>
      ) : (
        <>
          <div className='blog-card-content'>
            <h2 className='blog-card-title'>{title}</h2>
            <div className='blog-card-author'>
              {author && <span className='blog-card-author-name'>{author}</span>}
              {date && <span className='blog-card-date'>{new Date(date).toLocaleDateString()}</span>}
            </div>
            <Link to={link} className='blog-card-readmore'>Read more</Link>
          </div>
          <div className='blog-card-likes'>
            <span className='heart-icon'>♡</span> 45
          </div>
        </>
      )}
    </div>
  );
}
BlogCard.propTypes = {
  image: PropTypes.string.isRequired,
  date: PropTypes.oneOfType([PropTypes.string, PropTypes.instanceOf(Date)]),
  title: PropTypes.string.isRequired,
  excerpt: PropTypes.string,
  link: PropTypes.string.isRequired,
  id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  author: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'latest']),
  className: PropTypes.string,
  style: PropTypes.object,
};

export default BlogCard;