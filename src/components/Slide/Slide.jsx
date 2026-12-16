
import { useState } from 'react';
import { Slide } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';

// eslint-disable-next-line react/prop-types
const SlideShow = ({ images }) => {
  const slideImages = images;
  const [activeIndex, setActiveIndex] = useState(0);

  const properties = {
    infinite: true,
    indicators: true,
    arrows: false,
  };

  const handleSlideChange = (_from, to) => setActiveIndex(to);

  return (
    <div className="slide-container">
      {slideImages.map((image, index) => (
        <div
          key={index}
          aria-hidden="true"
          className={`slide-background ${index === activeIndex ? 'is-active' : ''}`}
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.25) 60%, rgba(0, 0, 0, 0.15) 100%),
              linear-gradient(0deg, rgba(0, 0, 0, 0.45) 0%, transparent 50%),
              url(${image.url})
            `,
          }}
        />
      ))}
      <style>
        {`
          .each-slide {
            transition-timing-function: ease-in-out !important;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            width: 100vw;
          }
        `}
      </style>
      <Slide {...properties} onChange={handleSlideChange}>
        {slideImages.map((_, index) => (
          <div key={index} className="each-slide" aria-hidden="true" style={{ height: '100vh', width: '100vw' }}>
          </div>
        ))}
      </Slide>
      <div className="hero-text-overlay" key={activeIndex}>
        {slideImages[activeIndex].text}
      </div>
    </div>
  );
};

export default SlideShow;
