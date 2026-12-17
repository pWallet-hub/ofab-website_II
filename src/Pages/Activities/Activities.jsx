import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaAward,
  FaBookOpen,
  FaBullhorn,
  FaCheckCircle,
  FaChalkboardTeacher,
  FaChevronDown,
  FaFlask,
  FaQuoteLeft,
  FaSeedling,
  FaUsers,
  FaVideo,
} from 'react-icons/fa';

import award from '../../assets/_72A2638.jpg';
import cap1 from '../../assets/cap1.jpg';
import cap2 from '../../assets/DSC_1857.jpg';
import bul1 from '../../assets/bul1.jpg';
import bul2 from '../../assets/kevin1.jpg';
import heroImage from '../../assets/activity.jpg';
import bannerImage from '../../assets/DSC_4997.jpg';
import teamImage from '../../assets/shimo.jpg';
import storiesBg from '../../assets/ofab-cere.jpg';
import suc1 from '../../assets/suc1.jpg';
import suc2 from '../../assets/suc2.jpg';
import suc3 from '../../assets/suc3.jpg';
import rab from '../../assets/Rab.png';
import Allance from '../../assets/alliance.jpg';
import aatf from '../../assets/AATF.jpg';
import rmc from '../../assets/rmc.jpg';
import Partner from '../../components/Partners/Partners';
import './Activities.css';

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const VIDEO_URL = 'https://www.youtube.com/watch?v=BBWriPCPzOA';

const SERVICES = [
  {
    icon: FaAward,
    title: 'OFAB Media Awards (OMAs)',
    text: 'Celebrating exemplary journalism that promotes credible science reporting on agricultural biotechnology.',
    points: [
      'Recognise credible science reporting',
      'Strengthen public understanding',
      'Support food security and sustainable development',
    ],
    link: '/register',
    linkText: 'Learn More',
  },
  {
    icon: FaChalkboardTeacher,
    title: 'Capacity Building',
    text: 'Interactive workshops that empower media professionals, policymakers, and farmers.',
    points: [
      'Presentations and expert lectures',
      'Roundtable discussions',
      'Credible science communication',
    ],
    link: '/Capacity',
    linkText: 'Learn More',
  },
  {
    icon: FaSeedling,
    title: 'Seeing is Believing',
    text: 'Where innovation meets reality in the field, building trust through first-hand experience.',
    points: [
      'Learning trips to the field',
      'Meaningful conversations',
      'New voices sharing the story',
    ],
    link: '/Youth',
    linkText: 'Join Now',
  },
  {
    icon: FaFlask,
    title: 'Biotech Research Outreach',
    text: 'Raising awareness and understanding of different agricultural biotechnology solutions.',
    points: [
      'Make research easier to understand',
      'Connect scientists with the public',
      'Share local, relevant knowledge',
    ],
    link: '/who-we-are',
    linkText: 'Read More',
  },
  {
    icon: FaVideo,
    title: 'Media Engagement',
    text: 'Working with the media to promote accurate, fact-based, and scientific reporting.',
    points: [
      'Support factual reporting',
      'Demystify misinformation',
      'Build journalists’ knowledge',
    ],
    link: '/who-we-are',
    linkText: 'Read More',
  },
  {
    icon: FaBullhorn,
    title: 'Public Engagement & Awareness',
    text: 'Engaging policymakers, farmers, and civil society to appreciate biotechnology’s benefits.',
    points: [
      'Reach policymakers and farmers',
      'Involve civil society organisations',
      'Strengthen Rwanda’s food system',
    ],
    link: '/who-we-are',
    linkText: 'Read More',
  },
];

const TESTIMONIALS = [
  {
    image: suc1,
    name: 'Alex Nyandwi',
    quote:
      'Feeding a growing global population sustainably is a significant challenge. Enhanced crops are just one part of a broader strategy that leverages conventional, organic, and biotech farming systems for sustainable production, improved yields, and better nutrition.',
    link: 'https://x.com/AlexisNyandwi12/status/1922208195281330600',
  },
  {
    image: suc2,
    name: 'Patience Mumararungu',
    quote:
      'Through improved cassava varieties that are resistant to diseases and drought, Rwandan researcher Dr. @nduwath is helping farmers increase their yields and reduce losses.',
    link: 'https://x.com/M_Patience20/status/1927884597657833552',
  },
  {
    image: suc3,
    name: 'Anne Marie Uwimpuhwe',
    quote:
      'Ever wondered how we can make our crops more resilient? I recently visited RAB Rubona station, where they’re tackling a critical issue: cassava diseases like Cassava Brown Streak Disease (kabore).',
    link: 'https://x.com/UwimpuhweAnne/status/1923857158547849688',
  },
];

const BENEFITS = [
  {
    icon: FaFlask,
    title: 'Evidence-led',
    text: 'Clear, research-based biotechnology information that people can trust and share.',
  },
  {
    icon: FaUsers,
    title: 'Open dialogue',
    text: 'We connect stakeholders through open dialogue, from scientists to farmers.',
  },
  {
    icon: FaBookOpen,
    title: 'Progress together',
    text: 'By bringing people and perspectives together, locally relevant agricultural knowledge becomes easier to share and understand.',
  },
];

const CHIPS = ['Biotech Outreach', 'Media Engagement', 'Public Awareness', 'Capacity Building'];

const FAQS = [
  {
    q: 'What is the OFAB Rwanda Chapter?',
    a: 'OFAB is an informative platform that brings together stakeholders in biotechnology and the public to share knowledge, experiences, and contacts, and to explore how biotechnology can benefit the agricultural sector. The Rwanda Chapter was launched on 27th October 2021.',
  },
  {
    q: 'Who hosts and supports the Chapter?',
    a: 'The Chapter is hosted by the Rwanda Agriculture and Animal Resources Development Board (RAB) and implements its activities in partnership with Rwanda Media Commission and Alliance for Science Rwanda.',
  },
  {
    q: 'Who can take part in capacity-building sessions?',
    a: 'Our workshops are designed for media professionals, policymakers, and farmers, with presentations, expert lectures, and roundtable discussions.',
  },
  {
    q: 'What are the OFAB Media Awards?',
    a: 'The OFAB Media Awards (OMAs) celebrate journalism that promotes credible science reporting and helps the public understand agricultural biotechnology.',
  },
  {
    q: 'How can I get in touch?',
    a: 'Visit us at Rubirizi RAB Station, Kigali, call (+250) 788 772 201 or (+250) 785 855 080, or use the contact form on our home page. We are open Monday to Friday, 9:00 AM to 5:00 PM.',
  },
];

const PARTNERS = [
  { logo: rab, link: 'https://www.rab.gov.rw/', className: 'rab' },
  { logo: Allance, link: 'https://allianceforscience.org/' },
  { logo: aatf, link: 'https://www.aatf-africa.org/' },
  { logo: rmc, link: 'http://rmc.org.rw/' },
];

/* ------------------------------------------------------------------ */
/*  Hooks and small pieces                                             */
/* ------------------------------------------------------------------ */

const delay = (s) => ({ '--delay': `${s}s` });

function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll('.ac-reveal');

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
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return ref;
}

const Kicker = ({ children }) => (
  <span className="ac-kicker">
    <i aria-hidden="true" />
    {children}
  </span>
);

const PillButton = ({ to, href, children, external, ghost }) => {
  const content = (
    <>
      {children}
      <span className="ac-btn-icon">
        <FaArrowRight aria-hidden="true" />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className={`ac-btn ${ghost ? 'is-ghost' : ''}`}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link className={`ac-btn ${ghost ? 'is-ghost' : ''}`} to={to}>
      {content}
    </Link>
  );
};

const ChipsRow = () => (
  <div className="ac-chips-wrap">
    <ul className="ac-chips">
      {CHIPS.map((c) => (
        <li key={c}>
          <i aria-hidden="true" />
          {c}
        </li>
      ))}
    </ul>
    <p className="ac-chips-note">
      <span className="ac-note-dot" aria-hidden="true" />
      Have a question about our programs? <a href="/#contact">Contact us</a>
    </p>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function Activities() {
  const pageRef = useScrollReveal();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="ac-page" ref={pageRef}>
      {/* ===== Hero: stays fixed while the page content slides over it ===== */}
      <header className="ac-hero">
        <div className="ac-hero-bg" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="ac-hero-inner">
          <span className="ac-hero-pill">
            <i aria-hidden="true" />
            OFAB Rwanda Chapter
          </span>
          <h1 className="ac-hero-title">
            Turning agricultural biotechnology knowledge into action
          </h1>
          <p className="ac-hero-sub">
            From media awards and capacity-building workshops to field learning trips, we connect
            journalists, policymakers, farmers, and scientists around credible, evidence-based
            science.
          </p>
          <div className="ac-hero-actions">
            <PillButton href="#programs">Explore our programs</PillButton>
            <PillButton href={VIDEO_URL} external ghost>
              Watch our video
            </PillButton>
          </div>
        </div>
        <a className="ac-scroll" href="#programs" aria-label="Scroll to our programs">
          <span />
        </a>
      </header>

      <div className="ac-content">
      {/* ===== Service cards ===== */}
      <section className="ac-wrap ac-services" id="programs" aria-label="Our programs">
        <div className="ac-services-grid">
          {SERVICES.map(({ icon: Icon, title, text, points, link, linkText }, i) => (
            <article
              key={title}
              className="ac-service ac-reveal"
              style={delay((i % 3) * 0.12)}
            >
              <span className="ac-service-icon">
                <Icon aria-hidden="true" />
              </span>
              <h2>{title}</h2>
              <p>{text}</p>
              <ul>
                {points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <PillButton to={link}>{linkText}</PillButton>
            </article>
          ))}
        </div>
      </section>

      {/* ===== Mission banner ===== */}
      <section className="ac-banner" style={{ backgroundImage: `url(${bannerImage})` }}>
        <div className="ac-wrap ac-banner-inner">
          <div className="ac-banner-head ac-reveal">
            <Kicker>Watch our story</Kicker>
            <h2>From awareness to action: our mission in motion</h2>
            <p>
              We bring stakeholders and the public together to share knowledge and explore new
              ways of bringing the benefits of biotechnology to the agricultural sector.
            </p>
          </div>

          <div className="ac-banner-stats">
            <div className="ac-glass ac-reveal" style={delay(0.1)}>
              <strong>2021</strong>
              <span>Year the Chapter launched</span>
              <p>Launched on 27th October 2021 by AATF, MINAGRI, and RAB.</p>
            </div>
            <div className="ac-glass ac-reveal" style={delay(0.25)}>
              <strong>3</strong>
              <span>Flagship programs</span>
              <p>Media awards, capacity building, and field learning trips.</p>
            </div>
          </div>

          <div className="ac-banner-foot">
            <PillButton href={VIDEO_URL} external>
              Watch our video
            </PillButton>
          </div>
        </div>
      </section>

      {/* ===== Why choose us ===== */}
      <section className="ac-wrap ac-why">
        <div className="ac-why-text ac-reveal">
          <Kicker>Why choose us</Kicker>
          <h2 className="ac-heading">Purpose-led biotechnology dialogue you can trust</h2>
          <p className="ac-lead">
            Our work is guided by evidence, scientific knowledge, and open dialogue to ensure
            reliable and useful information reaches the people who need it.
          </p>

          <div className="ac-why-panel">
            <div className="ac-why-stats">
              <div>
                <strong>11</strong>
                <span>Programming committee members</span>
              </div>
              <div>
                <strong>6</strong>
                <span>Coordination team members</span>
              </div>
            </div>
            <div className="ac-why-feature">
              <span className="ac-round-icon">
                <FaFlask aria-hidden="true" />
              </span>
              <h3>Evidence-led</h3>
              <p>Clear, research-based biotechnology information for informed decisions.</p>
              <ul>
                <li>
                  <FaCheckCircle aria-hidden="true" /> Knowledge and experience sharing
                </li>
                <li>
                  <FaCheckCircle aria-hidden="true" /> Benefits for the agricultural sector
                </li>
              </ul>
            </div>
          </div>

          <PillButton to="/who-we-are">Learn More</PillButton>
        </div>

        <div className="ac-collage">
          <img
            className="ac-collage-main ac-reveal"
            data-anim="left"
            src={teamImage}
            alt="OFAB Rwanda stakeholders working together"
            loading="lazy"
          />
          <div className="ac-collage-side">
            <img
              className="ac-collage-a ac-reveal"
              data-anim="right"
              style={delay(0.15)}
              src={cap1}
              alt="Capacity-building workshop participants"
              loading="lazy"
            />
            <img
              className="ac-collage-b ac-reveal"
              data-anim="right"
              style={delay(0.3)}
              src={bul1}
              alt="Seeing is Believing field visit"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="ac-voices" style={{ backgroundImage: `url(${storiesBg})` }}>
        <div className="ac-wrap">
          <div className="ac-voices-head ac-reveal">
            <div>
              <Kicker>Our stories</Kicker>
              <h2 className="ac-heading is-light">Real stories of science and positive impact</h2>
            </div>
            <div className="ac-voices-side">
              <p>
                Hear from people who have followed and shared the impact of our work on social
                media.
              </p>
              <PillButton to="/">View all stories</PillButton>
            </div>
          </div>

          <div className="ac-voices-grid">
            {TESTIMONIALS.map((t, i) => (
              <figure key={t.name} className="ac-voice ac-reveal" style={delay(i * 0.15)}>
                <FaQuoteLeft className="ac-voice-mark" aria-hidden="true" />
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <img src={t.image} alt="" loading="lazy" />
                  <div>
                    <strong>{t.name}</strong>
                    <a href={t.link} target="_blank" rel="noopener noreferrer">
                      View post on X
                    </a>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Benefits ===== */}
      <section className="ac-wrap ac-benefits">
        <div className="ac-benefits-grid">
          <div className="ac-reveal">
            <Kicker>Our benefits</Kicker>
            <h2 className="ac-heading">The value you gain from our biotechnology expertise</h2>
            <p className="ac-lead">
              We combine research, open dialogue, and responsible communication to deliver
              reliable information that supports informed agricultural decisions.
            </p>
            <PillButton to="/who-we-are">Learn More</PillButton>
          </div>

          <div className="ac-benefit-list">
            {BENEFITS.map(({ icon: Icon, title, text }, i) => (
              <article key={title} className="ac-benefit ac-reveal" style={delay(i * 0.15)}>
                <span className="ac-round-icon is-outline">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <ChipsRow />
      </section>

      {/* ===== FAQ + partners ===== */}
      <section className="ac-faq">
        <div className="ac-wrap ac-faq-grid">
          <div className="ac-reveal">
            <Kicker>Frequently asked questions</Kicker>
            <h2 className="ac-heading">Clear information about our programs</h2>
            <p className="ac-lead">
              Explore answers to common questions about the Chapter, who it serves, and how to
              take part.
            </p>
          </div>

          <div className="ac-accordion">
            {FAQS.map((item, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={item.q}
                  className={`ac-acc-item ac-reveal ${open ? 'is-open' : ''}`}
                  style={delay(i * 0.08)}
                >
                  <h3>
                    <button
                      type="button"
                      id={`ac-faq-btn-${i}`}
                      aria-expanded={open}
                      aria-controls={`ac-faq-panel-${i}`}
                      onClick={() => setOpenFaq(open ? -1 : i)}
                    >
                      <span>
                        {i + 1}. {item.q}
                      </span>
                      <FaChevronDown aria-hidden="true" />
                    </button>
                  </h3>
                  <div
                    id={`ac-faq-panel-${i}`}
                    className="ac-acc-panel"
                    role="region"
                    aria-labelledby={`ac-faq-btn-${i}`}
                  >
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ac-wrap ac-partners ac-reveal">
          <h3>Trusted by leading partners</h3>
          <div className="ac-partners-row">
            {PARTNERS.map((p) => (
              <Partner key={p.link} logo={p.logo} link={p.link} className={p.className} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== What we do ===== */}
      <section className="ac-wrap ac-doing">
        <div className="ac-doing-head ac-reveal">
          <Kicker>What we do</Kicker>
          <h2>
            Helping farmers, journalists, and policymakers take a concrete step toward informed
            decisions
          </h2>
        </div>

        <div className="ac-doing-grid">
          <article className="ac-tile is-light ac-reveal">
            <h3>Seeing is Believing</h3>
            <p>Learning trips that build trust and inspire new voices.</p>
            <img src={bul2} alt="Seeing is Believing field learning trip" loading="lazy" />
          </article>

          <article className="ac-tile is-lime ac-reveal" style={delay(0.12)}>
            <span className="ac-round-icon is-dark">
              <FaAward aria-hidden="true" />
            </span>
            <h3>Media Awards</h3>
            <p>Celebrating credible science reporting.</p>
            <ul>
              <li>Journalism and science</li>
            </ul>
          </article>

          <article className="ac-tile is-dark ac-reveal" style={delay(0.24)}>
            <img src={award} alt="OFAB Media Awards ceremony" loading="lazy" />
            <strong>2021</strong>
            <span>Chapter launched</span>
          </article>

          <article className="ac-tile is-light ac-reveal" style={delay(0.36)}>
            <img src={cap2} alt="Capacity-building session" loading="lazy" />
            <h3>Capacity Building</h3>
            <p>Workshops for media, policymakers, and farmers.</p>
            <Link to="/Capacity" className="ac-tile-link">
              Read more <FaArrowRight aria-hidden="true" />
            </Link>
          </article>
        </div>

        <ChipsRow />
      </section>
      </div>
    </div>
  );
}