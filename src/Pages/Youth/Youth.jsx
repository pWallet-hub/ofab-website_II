import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Handshake,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Sprout,
  Star,
  Trophy,
  Users,
  X,
} from 'lucide-react';

import look from '../../assets/_72A2724.jpg';
import grace from '../../assets/grace.jpg';
import gang from '../../assets/gang.jpg';
import irrigate from '../../assets/irrigate.jpg';
import white from '../../assets/white.jpg';
import black from '../../assets/black.jpg';
import hall from '../../assets/hall.jpg';
import arm from '../../assets/arm.jpg';
import './Youth.css';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const MARQUEE_ITEMS = [
  'Seeing is Believing',
  'Youth Empowerment',
  'Women in Agriculture',
  'Confined Field Trials',
  'OMAs 2022',
  'OMAs 2023',
  'OMAs 2024',
  'OMAs 2025',
];

const OMAS_COLLECTIONS = [
  {
    id: 'omas-2022',
    title: 'OMAs 2022',
    icon: Trophy,
    description:
      'Inaugural edition in Rwanda recognizing pioneering journalists and bringing youth and women leaders into biotechnology dialogue.',
    cover: look,
    photos: [
      { src: look, alt: 'Young farmers inspecting crops and learning modern techniques' },
      { src: hall, alt: 'Conference hall sessions on youth development and science reporting' },
    ],
  },
  {
    id: 'omas-2023',
    title: 'OMAs 2023',
    icon: Award,
    description:
      'Expanded field visits to Confined Field Trials, spotlighting virus-resistant cassava and evidence-based storytelling.',
    cover: grace,
    photos: [
      { src: grace, alt: 'Women empowerment in agricultural biotechnology' },
      { src: irrigate, alt: 'Modern irrigation systems training for young farmers' },
    ],
  },
  {
    id: 'omas-2024',
    title: 'OMAs 2024',
    icon: Sprout,
    description:
      'Third edition deepening collaboration between researchers, media practitioners, and young agri-entrepreneurs across Rwanda.',
    cover: gang,
    photos: [
      { src: gang, alt: 'Youth collaboration and teamwork in agriculture' },
      { src: white, alt: 'Agricultural innovation and technology showcase' },
    ],
  },
  {
    id: 'omas-2025',
    title: 'OMAs 2025',
    icon: Users,
    description:
      'Fourth edition introducing the Digital & Social Media Influencers category to empower younger audiences with factual science.',
    cover: black,
    photos: [
      { src: black, alt: 'Youth engagement in sustainable farming practices' },
      { src: arm, alt: 'Hands-on training with modern agricultural equipment' },
    ],
  },
];

const IMPACT_POINTS = [
  'Guided journeys to Confined Field Trials (CFTs) for cassava and potato',
  'Women in agriculture empowered with modern biotechnology knowledge',
  'Youth innovation networks connecting media, influencers, and farmers',
];

const FAQS = [
  {
    q: 'What is “Seeing is Believing”?',
    a: 'It is a hands-on field experience launched by OFAB Rwanda that takes journalists, young influencers, women leaders, and agri-entrepreneurs directly to Confined Field Trials (CFTs) to witness agricultural biotechnology up close.',
  },
  {
    q: 'Which crops are featured in the field trials?',
    a: 'Participants visit test plots featuring virus-resistant, drought-tolerant cassava and late-blight-resistant Irish potato varieties developed by Rwandan researchers.',
  },
  {
    q: 'Who can join the Youth & Women Empowerment program?',
    a: 'The initiative welcomes young farmers, agri-entrepreneurs, women community leaders, journalists, and digital content creators passionate about agricultural innovation.',
  },
  {
    q: 'How does it connect to the OFAB Media Awards (OMAs)?',
    a: 'Field learning trips equip journalists and digital creators with accurate, first-hand stories that strengthen public understanding and feed into ethical reporting recognized by the OMAs.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Walking through the cassava test plots showed me how science is solving real problems for farmers in Rwanda. Seeing truly is believing.',
    name: 'Women Leader',
    role: 'Agri-Entrepreneur',
    avatar: grace,
  },
  {
    quote:
      'The field visit connected me with researchers and fellow youth innovators. Now I share evidence-based agriculture stories with confidence.',
    name: 'Youth Advocate',
    role: 'Digital Creator',
    avatar: look,
  },
  {
    quote:
      'Seeing disease-resistant potato varieties growing right in front of us helped bridge the gap between laboratory research and the community.',
    name: 'Field Participant',
    role: 'Community Builder',
    avatar: gang,
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const delay = (s) => ({ '--delay': `${s}s` });

function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll('.yt-reveal');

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

function CountUp({ end, suffix = '', duration = 1500 }) {
  const [count, setCount] = useState(0);
  const elRef = useRef(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return undefined;

    if (!('IntersectionObserver' in window)) {
      setCount(end);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [end, duration]);

  return (
    <span ref={elRef}>
      {count}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function Youth() {
  const pageRef = useScrollReveal();
  const [openFaq, setOpenFaq] = useState(0);
  const [activeCollection, setActiveCollection] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openCollectionLightbox = (collection, index = 0) => {
    setActiveCollection(collection);
    setPhotoIndex(index);
  };

  useEffect(() => {
    if (!activeCollection) return undefined;
    const total = activeCollection.photos.length;

    const onKey = (e) => {
      if (e.key === 'Escape') setActiveCollection(null);
      if (e.key === 'ArrowRight') setPhotoIndex((p) => (p + 1) % total);
      if (e.key === 'ArrowLeft') setPhotoIndex((p) => (p - 1 + total) % total);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [activeCollection]);

  const currentPhoto = activeCollection ? activeCollection.photos[photoIndex] : null;

  return (
    <div className="yt-page" ref={pageRef}>
      {/* ===== Hero (fixed background, left-aligned) ===== */}
      <header className="yt-hero" style={{ backgroundImage: `url(${look})` }}>
        <div className="yt-wrap yt-hero-inner">
          <span className="yt-hero-pill">
            <Sparkles size={14} aria-hidden="true" />
            Seeing is Believing · OFAB Rwanda
          </span>
          <h1 className="yt-hero-title">Youth & Women Empowerment</h1>
          <p className="yt-hero-sub">
            At OFAB Rwanda, we believe the best way to understand agricultural biotechnology is to
            see it in action. That's why we launched “Seeing is Believing”—a
            hands-on field experience taking you straight to the Confined Field Trials (CFTs) for
            cassava and potato.
          </p>
          <div className="yt-hero-actions">
            <Link to="/activities" className="yt-btn-ghost">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Activities
            </Link>
            <a href="#omas-editions" className="yt-btn-accent">
              Explore OMAs Collections <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* ===== Marquee Ticker ===== */}
      <div className="yt-marquee" aria-hidden="true">
        <div className="yt-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="yt-marquee-item">
              <Star size={14} fill="currentColor" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ===== 4-Card Single-Row OMAs Collection Grid ===== */}
      <section
        id="omas-editions"
        className="yt-band yt-collections"
        aria-label="OFAB Media Awards Collections"
      >
        <div className="yt-wrap">
          <div className="yt-cards-grid">
            {OMAS_COLLECTIONS.map((col, i) => {
              const Icon = col.icon;
              return (
                <button
                  key={col.id}
                  type="button"
                  className="yt-col-card yt-reveal"
                  style={delay(i * 0.08)}
                  onClick={() => openCollectionLightbox(col, 0)}
                >
                  <div
                    className="yt-col-bg"
                    style={{ backgroundImage: `url(${col.cover})` }}
                    aria-hidden="true"
                  />
                  <div className="yt-col-overlay" aria-hidden="true" />

                  <div className="yt-col-content">
                    <span className="yt-col-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>

                    <div className="yt-col-text">
                      <h2>{col.title}</h2>
                      <p>{col.description}</p>
                    </div>

                    <div className="yt-col-foot">
                      <span className="yt-col-link">
                        View Collection ({col.photos.length})
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Fixed-BG Impact Section ===== */}
      <section className="yt-impact-band" style={{ backgroundImage: `url(${gang})` }}>
        <div className="yt-wrap yt-impact-inner">
          <div className="yt-impact-top yt-reveal">
            <div>
              <span className="yt-kicker is-light">
                <i aria-hidden="true" />
                Our Impact
              </span>
              <h2 className="yt-heading is-light">Seeing is Believing in Action</h2>
            </div>

            <div className="yt-impact-side">
              <p>
                These aren't just ordinary visits. They are carefully guided journeys bringing
                together journalists, young influencers, women leaders, and agri-entrepreneurs to
                witness groundbreaking science growing in test plots today.
              </p>
              <a href="/#contact" className="yt-btn-accent">
                Join Next Visit <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="yt-impact-grid">
            <article className="yt-impact-card yt-reveal" style={delay(0.08)}>
              <div className="yt-impact-stat">
                <CountUp end={200} suffix="+" />
              </div>
              <span className="yt-col-icon is-small">
                <Users size={18} aria-hidden="true" />
              </span>
              <h3>Young Leaders Engaged</h3>
              <p>
                Empowering young minds to embrace agricultural innovation and become future leaders
                in biotechnology across Rwanda.
              </p>
            </article>

            <div className="yt-impact-photo yt-reveal" style={delay(0.16)}>
              <img src={grace} alt="Women empowerment in agricultural biotechnology" loading="lazy" />
            </div>

            <article className="yt-impact-card yt-reveal" style={delay(0.24)}>
              <div className="yt-impact-mini-thumb">
                <img src={irrigate} alt="Modern irrigation systems training" loading="lazy" />
              </div>
              <h3>
                <CountUp end={60} suffix="%" /> Women Participation
              </h3>
              <p>Building inclusive networks of women farmers and youth entrepreneurs:</p>
              <ul className="yt-check-list">
                <li>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  Virus-resistant & drought-tolerant cassava
                </li>
                <li>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  Late-blight-resistant Irish potato trials
                </li>
              </ul>
            </article>
          </div>

          <p className="yt-impact-note yt-reveal">
            <span>Ready to see innovation up close? —</span>{' '}
            <Link to="/activities">Explore All Programs</Link>
          </p>
        </div>
      </section>

      {/* ===== What Makes Our Impact Strong ===== */}
      <section className="yt-band yt-strong">
        <div className="yt-wrap yt-strong-grid">
          <div className="yt-strong-text yt-reveal" data-anim="left">
            <span className="yt-kicker">
              <i aria-hidden="true" />
              Empowerment Pillars
            </span>
            <h2 className="yt-heading">Women, Youth & Community Building</h2>
            <p className="yt-strong-lead">
              From cassava that resists deadly viruses and tolerates drought, to potatoes that
              fight off late blight—these innovations are real, and we connect the next generation
              directly with the scientists making them possible.
            </p>

            <div className="yt-strong-box">
              <ul>
                {IMPACT_POINTS.map((point) => (
                  <li key={point}>
                    <span className="yt-strong-bullet">
                      <Handshake size={15} aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link to="/who-we-are" className="yt-btn-accent">
              Learn More <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="yt-strong-visual yt-reveal" data-anim="right" style={delay(0.12)}>
            <div className="yt-collage-top">
              <img src={white} alt="Agricultural innovation and technology showcase" loading="lazy" />
              <div className="yt-float-call">
                <span className="yt-float-icon">
                  <Phone size={16} aria-hidden="true" />
                </span>
                <div>
                  <small>Call Us</small>
                  <strong>+250 788 772 201</strong>
                </div>
              </div>
            </div>
            <div className="yt-collage-bottom">
              <img src={hall} alt="Conference hall sessions on youth development" loading="lazy" />
              <img src={arm} alt="Hands-on training with modern agricultural equipment" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2-Column FAQ Accordion ===== */}
      <section className="yt-band yt-faq-band">
        <div className="yt-wrap">
          <div className="yt-faq-head yt-reveal">
            <div>
              <span className="yt-kicker">
                <i aria-hidden="true" />
                Frequently Asked Questions
              </span>
              <h2 className="yt-heading">About Seeing is Believing</h2>
            </div>
            <div className="yt-faq-side">
              <p>
                Find answers about our field learning trips, Confined Field Trials, and how youth
                and women leaders participate.
              </p>
              <a href="/#contact" className="yt-btn-accent">
                Contact Us <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="yt-faq-grid">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className={`yt-faq-item yt-reveal ${isOpen ? 'is-open' : ''}`}
                  style={delay((i % 2) * 0.08)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  >
                    <span>
                      {i + 1}. {item.q}
                    </span>
                    <span className="yt-faq-toggle">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <div className="yt-faq-panel">
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== Fixed-BG Testimonials ===== */}
      <section className="yt-band yt-voices" style={{ backgroundImage: `url(${black})` }}>
        <div className="yt-wrap yt-voices-inner">
          <div className="yt-voices-head yt-reveal">
            <span className="yt-kicker is-light">
              <i aria-hidden="true" />
              Testimonials
            </span>
            <h2 className="yt-heading is-light">Voices from the Field</h2>
            <p>
              Reflections from young leaders, women entrepreneurs, and journalists who visited the
              Confined Field Trials.
            </p>
          </div>

          <div className="yt-voices-grid">
            {TESTIMONIALS.map((t, i) => (
              <article key={t.name} className="yt-voice-card yt-reveal" style={delay(i * 0.1)}>
                <div className="yt-stars" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={14} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <blockquote>“{t.quote}”</blockquote>
                <div className="yt-voice-foot">
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                  <img src={t.avatar} alt={t.name} loading="lazy" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Collection Lightbox Modal ===== */}
      {currentPhoto &&
        createPortal(
          <div
            className="yt-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCollection.title} collection`}
            onClick={() => setActiveCollection(null)}
          >
            <button
              type="button"
              className="yt-lb-close"
              onClick={() => setActiveCollection(null)}
              aria-label="Close collection viewer"
            >
              <X size={20} />
            </button>

            {activeCollection.photos.length > 1 && (
              <button
                type="button"
                className="yt-lb-nav is-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIndex(
                    (p) => (p - 1 + activeCollection.photos.length) % activeCollection.photos.length
                  );
                }}
                aria-label="Previous photo"
              >
                <ChevronLeft size={22} />
              </button>
            )}

            <div className="yt-lb-frame" onClick={(e) => e.stopPropagation()}>
              <img key={currentPhoto.src} src={currentPhoto.src} alt={currentPhoto.alt} />
              <div className="yt-lb-caption">
                <span className="yt-lb-badge">{activeCollection.title}</span>
                <p>{currentPhoto.alt}</p>
                <span className="yt-lb-count">
                  {photoIndex + 1} / {activeCollection.photos.length}
                </span>
              </div>
              {activeCollection.photos.length > 1 && (
                <div className="yt-lb-thumbs">
                  {activeCollection.photos.map((ph, idx) => (
                    <button
                      key={ph.alt}
                      type="button"
                      className={`yt-lb-thumb ${idx === photoIndex ? 'is-active' : ''}`}
                      onClick={() => setPhotoIndex(idx)}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <img src={ph.src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {activeCollection.photos.length > 1 && (
              <button
                type="button"
                className="yt-lb-nav is-next"
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIndex((p) => (p + 1) % activeCollection.photos.length);
                }}
                aria-label="Next photo"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>,
          document.body
        )}
    </div>
  );
}