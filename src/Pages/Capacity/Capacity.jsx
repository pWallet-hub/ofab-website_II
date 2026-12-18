import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FlaskConical,
  GraduationCap,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react';

import heroBg from '../../assets/DSC_2083.jpg';
import impactBg from '../../assets/DSC_4997.jpg';
import voicesBg from '../../assets/DSC_2210.jpg';
import group from '../../assets/DSC_2210.jpg';
import buy from '../../assets/tem.jpg';
import busy from '../../assets/DSC_1850.jpg';
import about1 from '../../assets/_72A2576.jpg';
import info from '../../assets/DSC_2123 copy.jpg';
import empower from '../../assets/DSC_2232.jpg';
import nutrition from '../../assets/DSC_3576 copy.jpg';
import hallowen from '../../assets/DSC_2083.jpg';
import happy from '../../assets/DSC_3691 copy.jpg';
import increase from '../../assets/_72A2607.jpg';
import market from '../../assets/DSC_3699 copy.jpg';
import pest from '../../assets/DSC_1826_copy.jpg';
import truck from '../../assets/DSC_2119.jpg';
import girl from '../../assets/_72A2747.jpg';
import boy from '../../assets/DSC_4997.jpg';
import './Capacity.css';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const MARQUEE_ITEMS = [
  'Training',
  'Research',
  'Fieldwork',
  'Empowerment',
  'Knowledge',
  'Events',
];

const COLLECTIONS = [
  {
    id: 'Training',
    title: 'Training',
    icon: GraduationCap,
    description:
      'Interactive workshops and hands-on sessions empowering journalists, policymakers, and young agri-entrepreneurs.',
    cover: group,
    photos: [
      { src: group, alt: 'Group training session on agricultural biotechnology' },
      { src: boy, alt: 'Young professionals in agricultural training' },
      { src: busy, alt: 'Interactive workshop activities' },
      { src: about1, alt: 'Professional development sessions' },
    ],
  },
  {
    id: 'Research',
    title: 'Research',
    icon: FlaskConical,
    description:
      'Evidence-based biotechnology research insights driving agricultural productivity and resilient crop varieties.',
    cover: buy,
    photos: [
      { src: buy, alt: 'Agricultural biotechnology research and development' },
      { src: increase, alt: 'Agricultural productivity improvement' },
    ],
  },
  {
    id: 'Fieldwork',
    title: 'Fieldwork',
    icon: Compass,
    description:
      'Real-world field visits, pest management training, and demonstrations at cutting-edge biotech research sites.',
    cover: pest,
    photos: [
      { src: pest, alt: 'Pest management and crop protection training' },
      { src: truck, alt: 'Modern agricultural equipment demonstration' },
    ],
  },
  {
    id: 'Empowerment',
    title: 'Empowerment',
    icon: Users,
    description:
      'Elevating women leaders, youth voices, and community advocates championing biotechnology adoption in Rwanda.',
    cover: girl,
    photos: [
      { src: girl, alt: 'Women empowerment in agriculture' },
      { src: empower, alt: 'Community empowerment initiatives' },
    ],
  },
  {
    id: 'Knowledge',
    title: 'Knowledge',
    icon: BookOpen,
    description:
      'Clear science communication, nutrition education, and value-chain knowledge sharing for informed decisions.',
    cover: info,
    photos: [
      { src: info, alt: 'Information sharing and knowledge transfer' },
      { src: nutrition, alt: 'Nutrition education and awareness' },
      { src: market, alt: 'Market linkage and value chain training' },
    ],
  },
  {
    id: 'Events',
    title: 'Events',
    icon: CalendarDays,
    description:
      'Consultative engagement forums, stakeholder conferences, and celebrations of science-driven progress.',
    cover: hallowen,
    photos: [
      { src: hallowen, alt: 'Conference and networking events' },
      { src: happy, alt: 'Successful training completion celebration' },
    ],
  },
];

const IMPACT_POINTS = [
  'Evidence-led science communication tailored for Rwandan media',
  'Hands-on field visits to modern biotechnology research stations',
  'Inclusive forums for women leaders, youth, and policymakers',
];

const FAQS = [
  {
    q: 'What is the goal of OFAB Rwanda capacity building?',
    a: 'Our workshops strengthen the link between scientific innovation and public understanding by equipping participants with accurate, evidence-based biotechnology knowledge.',
  },
  {
    q: 'Who can participate in these workshops?',
    a: 'We welcome media professionals, digital content creators, policymakers, women leaders, and young agri-entrepreneurs across Rwanda.',
  },
  {
    q: 'Do participants visit agricultural research sites?',
    a: 'Yes. Through our Seeing is Believing approach, sessions include field visits to biotech research sites for first-hand learning.',
  },
  {
    q: 'How are journalists supported after training?',
    a: 'Journalists gain ongoing access to scientists, factual resources, and the opportunity to compete in the annual OFAB Media Awards (OMAs).',
  },
  {
    q: 'How many professionals have been trained?',
    a: 'Over 500 professionals have been trained across more than 50 interactive workshops with 15+ partner organizations.',
  },
  {
    q: 'How can my organization partner with OFAB Rwanda?',
    a: 'Reach out to our coordination team hosted at RAB Rubirizi Station in Kigali or use the contact section on our home page.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'The workshop gave me the clarity and scientific sources I needed to report confidently on modern crop biotechnology for rural farmers.',
    name: 'Media Participant',
    role: 'Science Journalist',
    avatar: about1,
  },
  {
    quote:
      'Visiting the research trials first-hand changed how I talk about agricultural innovation with my audience online. Seeing truly is believing.',
    name: 'Digital Creator',
    role: 'Youth Advocate',
    avatar: girl,
  },
  {
    quote:
      'Bringing scientists, women leaders, and farmers into the same room builds real trust and helps Rwanda move toward food security together.',
    name: 'Community Leader',
    role: 'Agri-Entrepreneur',
    avatar: empower,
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
    const targets = root.querySelectorAll('.cp-reveal');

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

// Smooth count-up animation when the stat enters the viewport
function CountUp({ end, suffix = '', duration = 1600 }) {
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

export default function Capacity() {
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
    <div className="cp-page" ref={pageRef}>
      {/* ===== Hero (fixed background, staggered entrance) ===== */}
      <header className="cp-hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="cp-wrap cp-hero-inner">
          <span className="cp-hero-pill">
            <Sparkles size={14} aria-hidden="true" />
            OFAB Rwanda Chapter
          </span>
          <h1 className="cp-hero-title">
            Empowering Voices Through Capacity Building
          </h1>
          <p className="cp-hero-sub">
            Interactive workshops, research outreach, and hands-on field visits equipping
            journalists, policymakers, women leaders, and young farmers with credible agricultural
            biotechnology knowledge.
          </p>
          <div className="cp-hero-actions">
            <Link to="/activities" className="cp-btn-ghost">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to Activities
            </Link>
            <a href="#collections" className="cp-btn-accent">
              Explore Collections <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* ===== Marquee Ticker (main lime color, pauses on hover) ===== */}
      <div className="cp-marquee" aria-hidden="true">
        <div className="cp-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="cp-marquee-item">
              <Star size={14} fill="currentColor" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ===== 6-Card Hover Collection Grid ===== */}
      <section
        id="collections"
        className="cp-band cp-collections"
        aria-label="Capacity Building Collections"
      >
        <div className="cp-wrap">
          <div className="cp-cards-grid">
            {COLLECTIONS.map((col, i) => {
              const Icon = col.icon;
              return (
                <button
                  key={col.id}
                  type="button"
                  className="cp-col-card cp-reveal"
                  style={delay((i % 3) * 0.08)}
                  onClick={() => openCollectionLightbox(col, 0)}
                >
                  <div
                    className="cp-col-bg"
                    style={{ backgroundImage: `url(${col.cover})` }}
                    aria-hidden="true"
                  />
                  <div className="cp-col-overlay" aria-hidden="true" />

                  <div className="cp-col-content">
                    <span className="cp-col-icon">
                      <Icon size={20} aria-hidden="true" />
                    </span>

                    <div className="cp-col-text">
                      <h2>{col.title}</h2>
                      <p>{col.description}</p>
                    </div>

                    <div className="cp-col-foot">
                      <span className="cp-col-link">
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
      <section className="cp-impact-band" style={{ backgroundImage: `url(${impactBg})` }}>
        <div className="cp-wrap cp-impact-inner">
          <div className="cp-impact-top cp-reveal">
            <div>
              <span className="cp-kicker is-light">
                <i aria-hidden="true" />
                Our Impact
              </span>
              <h2 className="cp-heading is-light">
                Thoughtful Actions with Measurable Impact
              </h2>
            </div>

            <div className="cp-impact-side">
              <p>
                Through consultative engagement workshops and field learning visits across Rwanda,
                we equip diverse voices to communicate agricultural biotechnology with clarity and
                credibility.
              </p>
              <a href="/#contact" className="cp-btn-accent">
                Get Involved <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="cp-impact-grid">
            <article className="cp-impact-card cp-reveal" style={delay(0.08)}>
              <div className="cp-impact-stat">
                <CountUp end={500} suffix="+" />
              </div>
              <span className="cp-col-icon is-small">
                <Award size={18} aria-hidden="true" />
              </span>
              <h3>Professionals Trained</h3>
              <p>
                Media professionals, policymakers, women leaders, and young farmers trained across
                more than 50 workshops.
              </p>
            </article>

            <div className="cp-impact-photo cp-reveal" style={delay(0.16)}>
              <img src={boy} alt="Young professionals in agricultural training" loading="lazy" />
            </div>

            <article className="cp-impact-card cp-reveal" style={delay(0.24)}>
              <div className="cp-impact-mini-thumb">
                <img src={happy} alt="Workshop completion celebration" loading="lazy" />
              </div>
              <h3>15+ Partner Organizations</h3>
              <p>Collaborating with national and continental institutions to advance science:</p>
              <ul className="cp-check-list">
                <li>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  50+ interactive workshops conducted
                </li>
                <li>
                  <CheckCircle2 size={15} aria-hidden="true" />
                  Evidence-based field learning trips
                </li>
              </ul>
            </article>
          </div>

          <p className="cp-impact-note cp-reveal">
            <span>Together we build a food-secure future —</span>{' '}
            <Link to="/activities">Explore All Programs</Link>
          </p>
        </div>
      </section>

      {/* ===== What Makes Our Impact Strong ===== */}
      <section className="cp-band cp-strong">
        <div className="cp-wrap cp-strong-grid">
          <div className="cp-strong-text cp-reveal" data-anim="left">
            <span className="cp-kicker">
              <i aria-hidden="true" />
              Who We Empower
            </span>
            <h2 className="cp-heading">What Makes Our Impact Strong</h2>
            <p className="cp-strong-lead">
              At the heart of Rwanda's agricultural transformation lies the power of
              communication. Our workshops bring together senior media professionals, digital
              influencers, women leaders, and young agri-entrepreneurs.
            </p>

            <div className="cp-strong-box">
              <ul>
                {IMPACT_POINTS.map((point) => (
                  <li key={point}>
                    <span className="cp-strong-bullet">
                      <CheckCircle2 size={15} aria-hidden="true" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link to="/who-we-are" className="cp-btn-accent">
              Learn More <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="cp-strong-visual cp-reveal" data-anim="right" style={delay(0.12)}>
            <div className="cp-collage-top">
              <img src={truck} alt="Modern agricultural demonstration" loading="lazy" />
              <div className="cp-float-call">
                <span className="cp-float-icon">
                  <Phone size={16} aria-hidden="true" />
                </span>
                <div>
                  <small>Call Us</small>
                  <strong>+250 788 772 201</strong>
                </div>
              </div>
            </div>
            <div className="cp-collage-bottom">
              <img src={market} alt="Value chain training session" loading="lazy" />
              <img src={nutrition} alt="Nutrition education session" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2-Column FAQ Accordion ===== */}
      <section className="cp-band cp-faq-band">
        <div className="cp-wrap">
          <div className="cp-faq-head cp-reveal">
            <div>
              <span className="cp-kicker">
                <i aria-hidden="true" />
                Frequently Asked Questions
              </span>
              <h2 className="cp-heading">Helping You Understand</h2>
            </div>
            <div className="cp-faq-side">
              <p>
                Find clear answers about our capacity building workshops, field visits, and how to
                join upcoming sessions.
              </p>
              <a href="/#contact" className="cp-btn-accent">
                Contact Us <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="cp-faq-grid">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.q}
                  className={`cp-faq-item cp-reveal ${isOpen ? 'is-open' : ''}`}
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
                    <span className="cp-faq-toggle">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <div className="cp-faq-panel">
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

      {/* ===== Fixed-BG Voices of Real People ===== */}
      <section className="cp-band cp-voices" style={{ backgroundImage: `url(${voicesBg})` }}>
        <div className="cp-wrap cp-voices-inner">
          <div className="cp-voices-head cp-reveal">
            <span className="cp-kicker is-light">
              <i aria-hidden="true" />
              Testimonials
            </span>
            <h2 className="cp-heading is-light">Voices of Real People</h2>
            <p>
              Reflections from journalists, youth advocates, and community leaders who participated
              in our workshops.
            </p>
          </div>

          <div className="cp-voices-grid">
            {TESTIMONIALS.map((t, i) => (
              <article key={t.name} className="cp-voice-card cp-reveal" style={delay(i * 0.1)}>
                <div className="cp-stars" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, s) => (
                    <Star key={s} size={14} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
                <blockquote>“{t.quote}”</blockquote>
                <div className="cp-voice-foot">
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
            className="cp-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCollection.title} collection`}
            onClick={() => setActiveCollection(null)}
          >
            <button
              type="button"
              className="cp-lb-close"
              onClick={() => setActiveCollection(null)}
              aria-label="Close collection viewer"
            >
              <X size={20} />
            </button>

            {activeCollection.photos.length > 1 && (
              <button
                type="button"
                className="cp-lb-nav is-prev"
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

            <div className="cp-lb-frame" onClick={(e) => e.stopPropagation()}>
              <img key={currentPhoto.src} src={currentPhoto.src} alt={currentPhoto.alt} />
              <div className="cp-lb-caption">
                <span className="cp-lb-badge">{activeCollection.title}</span>
                <p>{currentPhoto.alt}</p>
                <span className="cp-lb-count">
                  {photoIndex + 1} / {activeCollection.photos.length}
                </span>
              </div>
              {activeCollection.photos.length > 1 && (
                <div className="cp-lb-thumbs">
                  {activeCollection.photos.map((ph, idx) => (
                    <button
                      key={ph.alt}
                      type="button"
                      className={`cp-lb-thumb ${idx === photoIndex ? 'is-active' : ''}`}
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
                className="cp-lb-nav is-next"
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