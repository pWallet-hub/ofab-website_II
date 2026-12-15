/* eslint-disable react/no-unescaped-entities */

import './Home.css'
import SlideShow from '../../components/Slide/Slide'
import SuccessStoryCard from '../../components/SuccessStoryCard/SuccessStoryCard'
import BlogCard from '../../components/Card/BlogCard'

import happy from '../../assets/slide2.jpeg'
import woman from '../../assets/doctor.jpg'
import info from '../../assets/slide3.jpeg'
import group from '../../assets/shimo.jpg'
import speech from '../../assets/karangwa.jpg'

import suc1 from '../../assets/suc1.jpg'
import suc2 from '../../assets/suc2.jpg'
import suc3 from '../../assets/suc3.jpg'
import success from '../../assets/ofab-cere.jpg'
import promiseImage from '../../assets/about1.jpg'
import kwizera from '../../assets/kwizera.jpg'

import { Link } from 'react-router-dom';
import { FaArrowRight, FaBookOpen, FaCheckCircle, FaFlask, FaPlay, FaUsers, FaVideo } from "react-icons/fa";
import { HiOutlineSpeakerphone } from "react-icons/hi";
import { useCallback, useEffect, useState } from 'react';
import { BeatLoader } from 'react-spinners';
import { MdOutlineMyLocation } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";
import { getRecentBlogs } from '../../data/blogData';


// Shared hero overlay used by every slide
const HeroText = ({ children }) => (
  <div className='style'>
    <div className='hero-inner'>
      <span className='hero-pill'>
        <i className='hero-dot' />
        Open Forum on Agricultural Biotechnology
      </span>

      <h3 className='hero-title'>OFAB RWANDA CHAPTER</h3>
      <p className='hero-desc'>{children}</p>
    </div>
  </div>
);

const text1 = (
  <HeroText>
    OFAB RWANDA CHAPTER is committed to promoting public understanding of Agricultural Biotechnology and its potential to increase farmer’s productivity,protect the environment,improve nutrition and enhance security.
  </HeroText>
);

const text2 = (
  <HeroText>
    OFAB RWANDA CHAPTER help in establish and manage a range of platforms to enhance understanding of biotechnology in agriculture productivity in Rwanda.
  </HeroText>
);

const text3 = (
  <HeroText>
    OFAB RWANDA CHAPTER inform policy decision making processes on matter of agricultural biotechnology thought provision of factual well researched and scientific information .
  </HeroText>
);

const images = [
  { url: happy, text: text1 },
  { url: woman, text: text2 },
  { url: speech, text: text3 },
];





const stories = [
  {
    image: suc1,
    title: 'Alex Nyandwi',
    description: `According to the National Library of Medicine, the global population is projected to reach 9 billion. Feeding this population sustainably presents a significant challenge. While
#EnhancedCrops or #GMOs offer promising solutions, they are just one part of a broader strategy. Meeting global food demands requires a holistic approach—leveraging conventional, organic, and biotech farming systems to achieve sustainable production, improved yields, and better nutritional outcomes.`,
link: 'https://x.com/AlexisNyandwi12/status/1922208195281330600', 
  },
  {
    image: suc2,
    title: 'Patience Mumararungu',
    description: `Through improved cassava varieties that are resistant to diseases and drought, Rwandan researcher Dr. @nduwath
 is helping farmers increase their yields and reduce losses`,
 link: 'https://x.com/M_Patience20/status/1927884597657833552', 
  },
  {
    image: suc3,
    title: 'Anne Marie UWIMPUHWE',
    description: `Ever wondered how we can make our crops more resilient? I recently visited RAB Rubona station, where they're tackling a critical issue: cassava diseases like Cassava Brown Streak Disease(kabore)`,
    link:'https://x.com/UwimpuhweAnne/status/1923857158547849688'
  },
];

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const GetBlogs = useCallback(async () => {
    try {
      const blogs = await getRecentBlogs(3);
      setBlogs(blogs);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    GetBlogs();
  }, [GetBlogs]);

  useEffect(() => {
    const animatedElements = document.querySelectorAll('.animate-on-scroll:not(.animate-in)');
    if (!('IntersectionObserver' in window)) {
      animatedElements.forEach(element => element.classList.add('animate-in'));
      return;
    }

    const observerOptions = {
      threshold: 0.02,
      rootMargin: '0px 0px 220px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    animatedElements.forEach(element => observer.observe(element));

    return () => observer.disconnect();
  }, [blogs]);

  return (
    <div className='home'>
      <SlideShow images={images} />
      <div className='card-container'>
        <div className='card animate-on-scroll' style={{ transitionDelay: '0.03s' }}>
          <div className='log'><FaFlask /></div>
          <h1>Biotech Research Outreach</h1>
          <p>We play an important role in raising awareness and understanding of different Agricultural Biotechnology solutions.</p>
        </div>

        <div className='card1 animate-on-scroll' style={{ transitionDelay: '0.06s' }}>
          <div className='log1'><FaVideo /></div>
          <h1>Media Engagement</h1>
          <p>We work with the media to promote accurate, fact-based, and scientific reporting. The forum also demystifies misinformation about Agriculture Biotechnology.</p>
        </div>
        <div className='card animate-on-scroll' style={{ transitionDelay: '0.09s' }}>
          <div className='log'><HiOutlineSpeakerphone /></div>
          <h1>Public Engagement & Awareness</h1>
          <p>We engage stakeholders, including Policymakers, Farmers, Civil Society Organizations, and others, to raise awareness and appreciation of Agriculture Biotechnology's benefits to Rwanda's food system.</p>
        </div>
      </div>
      <section className='about-section-band' aria-labelledby='about-heading'>
        <div className='about-goals'>
          <div className='about-visual animate-on-scroll'>
            <img
              className='about-hero-image'
              src={group}
              alt="OFAB Rwanda agricultural biotechnology stakeholders"
            />
            <div className='about-image-badge'>
              <span className='about-badge-icon'><FaFlask /></span>
              <strong>OFAB Rwanda</strong>
              <span>Knowledge sharing</span>
            </div>
          </div>

          <div className='home-about-content animate-on-scroll'>
            <span className='about-kicker'><i aria-hidden='true' />About Us</span>
            <h1 id='about-heading' className='about-heading'>Open Forum on Agricultural Biotechnology</h1>

            <div className='about-feature-card animate-on-scroll' style={{ transitionDelay: '0.04s' }}>
              <div className='about-feature-image'>
                <img src={info} alt="" />
              </div>
              <div className='about-feature-copy'>
                <p>OFAB is an informative platform that brings together stakeholders in the field of Biotechnology and the public to enable interactions, sharing, and exchange of knowledge, experiences, contacts, and exploring new avenues of bringing the benefits of biotechnology to the Agricultural sector.</p>
                <span>OFAB Rwanda Chapter</span>
              </div>
            </div>

            <div className='about-feature-list'>
              <div className='about-feature-item'>
                <span className='about-feature-icon'><FaUsers /></span>
                <div>
                  <h2>Stakeholder Engagement</h2>
                  <p>Bringing biotechnology stakeholders and the public together.</p>
                </div>
              </div>
              <div className='about-feature-item'>
                <span className='about-feature-icon'><FaBookOpen /></span>
                <div>
                  <h2>Knowledge Exchange</h2>
                  <p>Encouraging interaction, experience sharing, and new ideas.</p>
                </div>
              </div>
            </div>

            <div className='about-divider' />
            <div className='about-bottom'>
              <div className='about-check-list'>
                <span><FaCheckCircle /> Knowledge and experience sharing</span>
                <span><FaCheckCircle /> Benefits for the agricultural sector</span>
              </div>
              <Link to='/who-we-are' className='about-cta'>
                More About Us
                <span className='about-cta-icon'><FaArrowRight /></span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className='promise-section-band' id='promise' aria-labelledby='promise-heading'>
        <div className='promise-layout'>
          <div className='promise-visual animate-on-scroll'>
            <img src={promiseImage} alt="Farmers working together in a rice field" />
            <a
              className='promise-play'
              href='https://www.youtube.com/watch?v=BBWriPCPzOA'
              target='_blank'
              rel='noopener noreferrer'
              aria-label='Watch the OFAB Rwanda promise video on YouTube'
            >
              <FaPlay aria-hidden='true' />
            </a>
            <span className='promise-visual-caption'>Working together for a stronger food system</span>
          </div>

          <div className='promise-content animate-on-scroll' style={{ transitionDelay: '0.08s' }}>
            <div className='promise-intro'>
              <span className='promise-kicker'>OUR PROMISE</span>
              <h1 id='promise-heading'>Science that serves Rwanda's farmers</h1>
              <p>We champion informed conversations about agricultural biotechnology and its potential to support productive, resilient farming in Rwanda.</p>
            </div>

            <div className='promise-details'>
              <div className='promise-points'>
                <article className='promise-point'>
                  <span className='promise-point-icon'><FaFlask aria-hidden='true' /></span>
                  <h2>Evidence-led</h2>
                  <p>We share clear, research-based information so people can explore biotechnology with confidence.</p>
                </article>
                <article className='promise-point'>
                  <span className='promise-point-icon'><FaUsers aria-hidden='true' /></span>
                  <h2>Open dialogue</h2>
                  <p>We connect farmers, researchers, policymakers, media, and communities through open dialogue.</p>
                </article>
                <div className='promise-footnote'>
                  <h2>Progress together</h2>
                  <p>By bringing people and perspectives together, we help make locally relevant agricultural knowledge easier to share and understand.</p>
                </div>
              </div>
              <img
                className='promise-support-image'
                src={kwizera}
                alt="Agricultural biotechnology stakeholders sharing ideas"
              />
            </div>

          </div>
        </div>
      </section>
      <section
        className='stories-section-band'
        aria-labelledby='stories-heading'
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.68), rgba(30, 41, 59, 0.62)), url(${success})`,
        }}
      >
        <div className='success-story animate-on-scroll'>
          <h1 id='stories-heading' className='success-title'>SUCCESS STORIES</h1>
          <div className='story-container'>
            {stories.map((story, index) => (
              <SuccessStoryCard
                key={index}
                story={story}
                className={`${index % 2 === 0 ? 'white-background' : 'green-background'} animate-on-scroll`}
                style={{ transitionDelay: `${index * 0.08}s` }}
              />
            ))}
          </div>
        </div>
      </section>
      <section className='news-section-band' aria-labelledby='news-heading'>
        <div className='success-story1 animate-on-scroll'>
          <h1 id='news-heading' className='section-title'>LATEST NEWS & UPDATES</h1>
          <div className='story-container12'>
            {loading ? (
              <div className='loading-container'>
                <BeatLoader color="#239E36" size={40} />
              </div>
            ) : (
              <div className='active-info3'>
                {blogs && blogs
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .slice(0, 3)
                  .map((blog, index) => (
                    <BlogCard
                      key={index}
                      image={blog?.mainPhoto}
                      date={blog?.publicationDate}
                      title={blog?.title}
                      excerpt={blog?.articleSummary}
                      author={blog?.author}
                      link={`/blog-post/${blog?._id}`}
                      variant="latest"
                      className="animate-on-scroll"
                      style={{ transitionDelay: `${index * 0.05}s` }}
                    />
                  ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className='contact-section-band' id='contact' aria-labelledby='contact-heading'>
        <div className='c animate-on-scroll'>
          <h1 id='contact-heading' className='section-title'>Contact Us</h1>
          <div className='contact1'>
            <div className='contact animate-on-scroll' style={{ transitionDelay: '0.04s' }}>
              <h4 className='contact-title'>Send Us A Message</h4>
              <form>
                <label>
                  <span className='form-name'>Name</span>
                  <input type="text" name="name"/>
                </label>
                <label>
                  Email
                  <input type="email" name="email" />
                </label>
                <label>
                  Subject
                  <input type="text" name="subject"/>
                </label>
                <label>
                  Message
                  <textarea name="message"></textarea>
                </label>
                <input type="submit" value="Send Message" id='button' />
              </form>
            </div>
            <div className="vertical-line"></div>

            <div className='address animate-on-scroll' style={{ transitionDelay: '0.08s' }}>
              <div className='location'>
                <div className='icon'>
                  <a href="https://goo.gl/maps/Kigali">
                    <MdOutlineMyLocation />
                  </a>
                </div>
                <div className='item'>
                  <h2>Office Location</h2>
                  <p>Rubirizi RAB Station, <br />
                    Kigali-Rwanda</p>
                </div>
              </div>
              <div className='phone'>
                <div className='icon'>
                  <FaPhone />
                </div>
                <div className='item'>
                  <h2>Phone number</h2>
                  <p>(+250) 788 772 201 <br />
                    (+250) 785 855 080</p>
                </div>
              </div>
              <div className='time'>
                <div className='icon'>
                  <IoTime />
                </div>
                <div className='item'>
                  <h2>Opening time</h2>
                  <p>Mon - Fri: 9:00 AM - 17:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}