import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Mail,
  Newspaper,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';

import heroBg from '../../assets/award-2024.jpg';
import newsletterBg from '../../assets/DSC_2210.jpg';
import { getAllBlogs } from '../../data/blogData';
import './News.css';

/* ------------------------------------------------------------------ */
/*  Data & Helpers                                                     */
/* ------------------------------------------------------------------ */

const MARQUEE_ITEMS = [
  'Latest News',
  'Biotech Stories',
  'Press Releases',
  'OFAB Rwanda',
  'Research Updates',
  'Community Voices',
];

const fakeSubscribe = () =>
  new Promise((resolve) =>
    setTimeout(() => resolve({ success: true, message: 'Subscribed successfully!' }), 1000)
  );

const delay = (s) => ({ '--delay': `${s}s` });

function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll('.nw-reveal');

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return ref;
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function News() {
  const pageRef = useScrollReveal();
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeMessage, setSubscribeMessage] = useState({ type: '', text: '' });
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchBlogs = async () => {
      try {
        const data = await getAllBlogs();
        if (isMounted) setBlogs(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error fetching stories:', error);
        if (isMounted) setErrorMessage('Failed to load stories. Please try again later.');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchBlogs();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return blogs;
    return blogs.filter(
      (story) =>
        story.title?.toLowerCase().includes(q) ||
        story.articleSummary?.toLowerCase().includes(q)
    );
  }, [blogs, searchQuery]);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubscribeMessage({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    setIsSubscribing(true);
    setSubscribeMessage({ type: '', text: '' });

    try {
      const response = await fakeSubscribe(email);
      setSubscribeMessage({ type: 'success', text: response.message });
      setEmail('');
      setTimeout(() => setSubscribeMessage({ type: '', text: '' }), 4000);
    } catch {
      setSubscribeMessage({ type: 'error', text: 'Subscription failed. Try again later.' });
    } finally {
      setIsSubscribing(false);
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="nw-page" ref={pageRef}>
      {/* ===== Hero (fixed background, left-aligned) ===== */}
      <header className="nw-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="nw-wrap nw-hero-inner">
          <span className="nw-hero-pill">
            <Sparkles size={14} aria-hidden="true" />
            OFAB Rwanda Chapter
          </span>

          <h1 className="nw-hero-title">Latest News & Stories</h1>

          <p className="nw-hero-sub">
            Discover evidence-based reporting, field updates, press releases, and trending stories
            shaping agricultural biotechnology across Rwanda and the continent.
          </p>

          <div className="nw-hero-actions">
            <Link to="/activities" className="nw-btn-ghost">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Activities
            </Link>
            <button
              type="button"
              className="nw-btn-accent"
              onClick={() => scrollToSection('nw-subscribe')}
            >
              Subscribe Now <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* ===== Marquee Ticker ===== */}
      <div className="nw-marquee" aria-hidden="true">
        <div className="nw-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="nw-marquee-item">
              <Star size={14} fill="currentColor" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ===== Stories Section ===== */}
      <section className="nw-band nw-stories" id="nw-stories" aria-labelledby="nw-stories-heading">
        <div className="nw-wrap">
          <div className="nw-stories-head nw-reveal">
            <div>
              <span className="nw-kicker">
                <i aria-hidden="true" />
                Updates & Articles
              </span>
              <h2 id="nw-stories-heading" className="nw-heading">
                Stay Ahead with the Latest News
              </h2>
            </div>

            <div className="nw-search-wrap">
              <Search size={16} className="nw-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search stories..."
                aria-label="Search news stories"
                className="nw-search-input"
              />
            </div>
          </div>

          {loading ? (
            <div className="nw-grid" aria-busy="true">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="nw-skeleton-card">
                  <div className="nw-skeleton-media" />
                  <div className="nw-skeleton-body">
                    <span className="nw-skeleton-line is-short" />
                    <span className="nw-skeleton-line" />
                    <span className="nw-skeleton-line is-mid" />
                  </div>
                </div>
              ))}
            </div>
          ) : errorMessage ? (
            <div className="nw-state-box">
              <AlertCircle size={28} aria-hidden="true" />
              <h3>Unable to Load Stories</h3>
              <p>{errorMessage}</p>
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="nw-state-box">
              <Newspaper size={28} aria-hidden="true" />
              <h3>No Stories Found</h3>
              <p>
                {searchQuery
                  ? `No articles matched "${searchQuery}". Try another keyword.`
                  : 'No stories are available right now. Check back soon.'}
              </p>
            </div>
          ) : (
            <div className="nw-grid">
              {filteredBlogs.map((story, index) => (
                <article
                  key={story._id || index}
                  className="nw-card nw-reveal is-visible"
                  style={delay((index % 3) * 0.08)}
                >
                  <Link to={`/blog-post/${story._id}`} className="nw-card-media">
                    <img
                      src={story.mainPhoto}
                      alt={story.title}
                      loading="lazy"
                    />
                  </Link>

                  <div className="nw-card-body">
                    <span className="nw-card-date">
                      <Calendar size={13} aria-hidden="true" />
                      {story.publicationDate}
                    </span>

                    <h3 className="nw-card-title">
                      <Link to={`/blog-post/${story._id}`}>{story.title}</Link>
                    </h3>

                    <p className="nw-card-excerpt">{story.articleSummary}</p>

                    <div className="nw-card-foot">
                      <Link to={`/blog-post/${story._id}`} className="nw-card-link">
                        Read Full Story
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== Fixed-BG Newsletter Subscription Band ===== */}
      <section
        id="nw-subscribe"
        className="nw-subscribe-band"
        style={{ backgroundImage: `url(${newsletterBg})` }}
        aria-labelledby="nw-sub-heading"
      >
        <div className="nw-wrap nw-subscribe-inner">
          <div className="nw-subscribe-card nw-reveal">
            <span className="nw-sub-icon" aria-hidden="true">
              <Mail size={24} />
            </span>

            <span className="nw-kicker is-light">
              <i aria-hidden="true" />
              Newsletter
            </span>

            <h2 id="nw-sub-heading" className="nw-heading is-light">
              Join Our Newsletter
            </h2>

            <p className="nw-sub-text">
              Get the latest agricultural biotechnology news, workshop announcements, and featured
              stories delivered straight to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="nw-sub-form" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="nw-sub-input"
              />
              <button
                type="submit"
                disabled={isSubscribing}
                className="nw-btn-accent nw-sub-btn"
              >
                {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </form>

            {subscribeMessage.text && (
              <p
                className={`nw-sub-msg ${
                  subscribeMessage.type === 'success' ? 'is-success' : 'is-error'
                }`}
                role="status"
              >
                {subscribeMessage.type === 'success' ? (
                  <CheckCircle2 size={16} aria-hidden="true" />
                ) : (
                  <AlertCircle size={16} aria-hidden="true" />
                )}
                {subscribeMessage.text}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}