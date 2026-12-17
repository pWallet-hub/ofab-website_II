import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Gift,
  Home,
  Megaphone,
  MonitorSmartphone,
  Newspaper,
  Quote,
  Radio,
  Sparkles,
  Star,
  Target,
  Trophy,
  Tv,
  Users,
} from 'lucide-react';

import heroBg from '../../assets/ofab-award.jpg';
import pio from '../../assets/pio.jpg';
import kwizera from '../../assets/kwizera.jpg';
import nyandwi from '../../assets/nyandwi.jpg';
import shimo from '../../assets/shimo.jpg';
import elias from '../../assets/elias.jpg';
import florentine from '../../assets/florentine.jpg';
import kevin from '../../assets/kevin1.jpg';
import celebrant from '../../assets/celebrant.jpg';
import winner from '../../assets/winner.jpg';
import nopic from '../../assets/nopic.jpg';
import RegistrationForm from '../../components/RegistrationForm/RegistrationForm';
import './Registration.css';

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const delay = (s) => ({ '--delay': `${s}s` });

function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll('.rg-reveal');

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

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

function PersonPhoto({ name, image, className }) {
  const hasPhoto = image && !String(image).toLowerCase().includes('nopic');
  if (hasPhoto) {
    return <img className={className} src={image} alt={name} loading="lazy" />;
  }
  return (
    <div className={`${className} rg-monogram`} aria-hidden="true">
      {getInitials(name)}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const TARGET_DATE = new Date('2025-09-02T06:00:00');
const GALLERY_URL = 'https://widestudio55.pixieset.com/rabgaladinner4theditionofofab';

const BENEFITS = [
  {
    icon: Trophy,
    title: 'Compete for Prestigious Awards',
    description:
      'Win up to $500 USD plus trophies and national recognition for excellence in agricultural journalism.',
  },
  {
    icon: Users,
    title: 'Network with Industry Leaders',
    description:
      'Connect with 70+ journalists, researchers, government officials, and industry experts.',
  },
  {
    icon: Target,
    title: 'Enhance Your Skills',
    description:
      'Participate in workshops and training sessions on science communication and biotechnology reporting.',
  },
  {
    icon: Star,
    title: 'Gain Recognition',
    description:
      'Build your professional reputation and showcase your work to a continental audience.',
  },
];

const CATEGORIES = [
  {
    icon: Newspaper,
    title: 'Print & Online Media',
    description:
      'Recognizes RMC-accredited journalists working in traditional print and online media covering biotechnology stories.',
  },
  {
    icon: Radio,
    title: 'Radio',
    description:
      'Recognizes RMC-accredited radio journalists producing impactful coverage on agricultural biotechnology topics.',
  },
  {
    icon: Tv,
    title: 'Television',
    description:
      'Recognizes RMC-accredited TV journalists and stations producing compelling agricultural biotechnology content.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Digital Content',
    description:
      'Recognizes digital content creators and social media influencers sharing factual stories on agricultural biotechnology.',
  },
];

const TIMELINE = [
  { date: '4th August 2025', event: 'Application Opens', status: 'active' },
  { date: '2nd September 2025', event: 'Application Deadline', status: 'upcoming' },
  { date: '8th September 2025', event: 'Participant Confirmation', status: 'upcoming' },
  { date: '12th September 2025', event: 'OMAs 2025 Celebration & Gala Dinner', status: 'upcoming' },
];

const CATEGORY_WINNERS = [
  {
    category: 'Radio Category',
    icon: Radio,
    first: {
      name: 'Prudence Kwizera',
      org: 'Radio Salus',
      achievement: 'Best Radio Coverage',
      image: kwizera,
    },
    second: {
      name: 'Florentine Mukarubayiza',
      org: 'Radio Huguka',
      achievement: 'Outstanding Contribution',
      image: florentine,
    },
  },
  {
    category: 'Television Category',
    icon: Tv,
    first: {
      name: 'Pio Mbarushimana',
      org: 'Rwanda Broadcasting Agency',
      achievement: 'Excellence in TV Reporting',
      image: pio,
    },
    second: {
      name: 'Bihoyiki Kevin',
      org: 'BTN TV',
      achievement: 'Outstanding Storytelling',
      image: kevin,
    },
  },
  {
    category: 'Print & Online Media',
    icon: Newspaper,
    first: {
      name: 'Michel Nkurunziza',
      org: 'The New Times',
      achievement: 'Best Print & Digital Story',
      image: nopic,
    },
    second: {
      name: 'Elias Hakizimana',
      org: 'The Inspirer',
      achievement: 'Inspiring Journalism',
      image: elias,
    },
  },
  {
    category: 'Digital Content & Social Media',
    icon: MonitorSmartphone,
    first: {
      name: 'Alexis Nyandwi',
      org: 'Digital Content Creator',
      achievement: 'Digital Innovation Leader',
      image: nyandwi,
    },
    second: {
      name: 'Yvette Shimo Umurerwa',
      org: 'Social Media Influencer',
      achievement: 'Engaging Content Creator',
      image: shimo,
    },
  },
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function Registration() {
  const pageRef = useScrollReveal();
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [isEventExpired, setIsEventExpired] = useState(() => new Date() > TARGET_DATE);

  useEffect(() => {
    setIsEventExpired(new Date() > TARGET_DATE);
  }, []);

  const handleRegistrationSuccess = () => {
    setRegistrationSuccess(true);
    setShowRegistrationForm(false);
  };

  /* -------------------- WINNERS VIEW (EXPIRED) -------------------- */
  if (isEventExpired) {
    return (
      <div className="rg-page" ref={pageRef}>
        {/* Hero */}
        <header
          className="rg-hero rg-hero-winners"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="rg-wrap rg-hero-inner">
            <span className="rg-pill">
              <Trophy size={14} aria-hidden="true" />
              Event Completed · 4th Edition
            </span>

            <h1 className="rg-hero-title">
              4<sup>th</sup> OFAB Media Awards{' '}
              <span className="rg-accent-text">2025 Winners</span>
            </h1>

            <p className="rg-hero-sub">
              <strong>Kigali, 19 September 2025</strong> — The Rwanda Agriculture and Animal
              Resources Development Board (RAB), in partnership with the Open Forum on Agricultural
              Biotechnology (OFAB) Rwanda Chapter, celebrated outstanding journalists and digital
              influencers for excellence in agricultural biotechnology reporting at Urban Park Hotel
              in Kigali.
            </p>

            <div className="rg-hero-actions">
              <a
                href={GALLERY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rg-btn"
              >
                View Event Gallery
                <span className="rg-btn-icon">
                  <ExternalLink size={14} aria-hidden="true" />
                </span>
              </a>
              <Link to="/" className="rg-btn is-ghost">
                Return to Home
                <span className="rg-btn-icon">
                  <Home size={14} aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>

          <nav className="rg-crumbs" aria-label="Breadcrumb">
            <div className="rg-wrap rg-crumbs-inner">
              <Link to="/">Home</Link>
              <ChevronRight size={13} aria-hidden="true" />
              <span aria-current="page">OFAB Media Awards 2025</span>
            </div>
          </nav>
        </header>

        {/* Overall Winner */}
        <section className="rg-band rg-overall-section" aria-labelledby="rg-overall-heading">
          <div className="rg-wrap">
            <div className="rg-section-head rg-reveal">
              <span className="rg-kicker">
                <i aria-hidden="true" />
                Grand Champion
              </span>
              <h2 id="rg-overall-heading" className="rg-heading">
                Overall Winner
              </h2>
            </div>

            <article className="rg-overall-card rg-reveal" style={delay(0.1)}>
              <div className="rg-overall-media">
                <PersonPhoto
                  name="Pio Mbarushimana"
                  image={pio}
                  className="rg-overall-photo"
                />
                <span className="rg-champ-badge">
                  <Trophy size={14} aria-hidden="true" />
                  Overall Champion
                </span>
              </div>

              <div className="rg-overall-body">
                <span className="rg-overall-label">
                  <Award size={15} aria-hidden="true" />
                  4th Edition Grand Prize
                </span>
                <h3>Pio Mbarushimana</h3>
                <p className="rg-overall-org">Rwanda Broadcasting Agency</p>
                <p className="rg-overall-desc">
                  Recognized for exceptional journalism in agricultural biotechnology reporting
                  across multiple media platforms, combining scientific accuracy with compelling
                  public storytelling.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Category Winners */}
        <section className="rg-band rg-winners-section" aria-labelledby="rg-categories-heading">
          <div className="rg-wrap">
            <div className="rg-section-head rg-reveal">
              <span className="rg-kicker">
                <i aria-hidden="true" />
                Honorees
              </span>
              <h2 id="rg-categories-heading" className="rg-heading">
                Category Winners
              </h2>
            </div>

            <div className="rg-cat-grid">
              {CATEGORY_WINNERS.map(({ category, icon: CatIcon, first, second }, i) => (
                <article
                  key={category}
                  className="rg-cat-card rg-reveal"
                  style={delay((i % 2) * 0.1)}
                >
                  <header className="rg-cat-head">
                    <span className="rg-cat-icon">
                      <CatIcon size={20} aria-hidden="true" />
                    </span>
                    <h3>{category}</h3>
                  </header>

                  <div className="rg-podium">
                    {/* 1st Place */}
                    <div className="rg-podium-card is-first">
                      <span className="rg-rank-badge is-first">
                        <Trophy size={12} aria-hidden="true" />
                        1st Place
                      </span>
                      <div className="rg-podium-media">
                        <PersonPhoto
                          name={first.name}
                          image={first.image}
                          className="rg-podium-photo"
                        />
                      </div>
                      <div className="rg-podium-info">
                        <h4>{first.name}</h4>
                        <p className="rg-podium-org">{first.org}</p>
                        <span className="rg-achievement is-first">
                          <Star size={12} aria-hidden="true" />
                          {first.achievement}
                        </span>
                      </div>
                    </div>

                    {/* 2nd Place */}
                    <div className="rg-podium-card is-second">
                      <span className="rg-rank-badge is-second">
                        <Award size={12} aria-hidden="true" />
                        2nd Place
                      </span>
                      <div className="rg-podium-media">
                        <PersonPhoto
                          name={second.name}
                          image={second.image}
                          className="rg-podium-photo"
                        />
                      </div>
                      <div className="rg-podium-info">
                        <h4>{second.name}</h4>
                        <p className="rg-podium-org">{second.org}</p>
                        <span className="rg-achievement is-second">
                          <CheckCircle2 size={12} aria-hidden="true" />
                          {second.achievement}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About the Awards */}
        <section className="rg-band rg-about-section" aria-labelledby="rg-about-heading">
          <div className="rg-wrap">
            <div className="rg-section-head rg-reveal">
              <span className="rg-kicker">
                <i aria-hidden="true" />
                Background
              </span>
              <h2 id="rg-about-heading" className="rg-heading">
                About the Awards
              </h2>
            </div>

            <div className="rg-about-grid rg-reveal" style={delay(0.1)}>
              <div className="rg-about-copy">
                <h3>Excellence in Agricultural Biotechnology Journalism</h3>
                <p>
                  Since its launch in 2006,{' '}
                  <strong>OFAB has promoted science-based dialogue on biotechnology</strong>{' '}
                  through its chapters across Africa, including Rwanda. The OFAB Media Awards
                  recognize ethical, professional, and impactful journalism that strengthens public
                  understanding of biotechnology's role in food security, economic growth, and
                  sustainable development.
                </p>
                <p>
                  The 2025 edition introduced a{' '}
                  <strong>Digital &amp; Social Media Influencers category</strong>, reflecting the
                  growing role of digital platforms in countering misinformation, amplifying
                  accurate narratives, and engaging younger audiences in agricultural science.
                </p>

                <blockquote className="rg-quote">
                  <Quote className="rg-quote-icon" size={22} aria-hidden="true" />
                  <p>
                    “By promoting responsible journalism, we ensure that biotechnology is understood
                    as a driver of agricultural transformation, food security, and sustainable
                    development in Rwanda and beyond.”
                  </p>
                  <cite>
                    — Dr. Florence Uwamahoro, Deputy Director General in charge of Agriculture
                    Development at RAB
                  </cite>
                </blockquote>
              </div>

              <div className="rg-about-gallery">
                <img src={celebrant} alt="OFAB Media Awards ceremony moments" loading="lazy" />
                <img src={winner} alt="OFAB Media Awards winners celebration" loading="lazy" />
              </div>
            </div>

            <div className="rg-footer-actions rg-reveal">
              <Link to="/" className="rg-btn is-dark">
                Return to Home
                <span className="rg-btn-icon">
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
              <a
                href={GALLERY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rg-btn"
              >
                View Event Gallery
                <span className="rg-btn-icon">
                  <ExternalLink size={14} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* -------------------- OPEN REGISTRATION VIEW -------------------- */
  return (
    <div className="rg-page" ref={pageRef}>
      {/* Hero */}
      <header
        className="rg-hero"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="rg-wrap rg-hero-inner">
          <span className="rg-pill">
            <Sparkles size={14} aria-hidden="true" />
            4th Edition · Open for Applications
          </span>

          <h1 className="rg-hero-title">
            OFAB Rwanda Media Awards{' '}
            <span className="rg-accent-text">Edition 2025</span>
          </h1>

          <p className="rg-hero-sub">
            Celebrating journalism that brings science closer to the people through fact-based and
            impactful storytelling on agricultural biotechnology.
          </p>

          {registrationSuccess ? (
            <div className="rg-success-card">
              <CheckCircle2 size={28} aria-hidden="true" />
              <div>
                <h3>Registration Successful</h3>
                <p>
                  Thank you for registering for OMAs 2025. You will receive a confirmation email
                  shortly.
                </p>
              </div>
            </div>
          ) : (
            <div className="rg-hero-actions">
              <button
                type="button"
                className="rg-btn"
                onClick={() => setShowRegistrationForm(true)}
              >
                Start Your Application
                <span className="rg-btn-icon">
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* About OMAS */}
      <section className="rg-band">
        <div className="rg-wrap rg-about-omas-grid">
          <div className="rg-about-copy rg-reveal">
            <span className="rg-kicker">
              <i aria-hidden="true" />
              About the Awards
            </span>
            <h2 className="rg-heading">About OFAB Media Awards</h2>
            <p>
              Since 2006, the Open Forum on Agricultural Biotechnology in Africa (OFAB) has worked
              to simplify scientific language, bust myths, and promote the truth behind biotech
              innovations that help farmers grow better and safer food.
            </p>
            <p>
              In Rwanda, the OMAs are organized by OFAB Rwanda Chapter under the leadership of RAB,
              in collaboration with Rwanda Media Commission (RMC) and Alliance for Science Rwanda,
              with support from the African Agricultural Technology Foundation (AATF).
            </p>
          </div>

          <div className="rg-highlights rg-reveal" style={delay(0.1)}>
            <div className="rg-highlight-item">
              <span className="rg-hi-icon">
                <Award size={20} aria-hidden="true" />
              </span>
              <div>
                <h3>National Recognition &amp; Continental Stage</h3>
                <p>
                  Top winners in Rwanda advance to represent the country at the OFAB Africa
                  Continental Awards.
                </p>
              </div>
            </div>
            <div className="rg-highlight-item">
              <span className="rg-hi-icon">
                <Gift size={20} aria-hidden="true" />
              </span>
              <div>
                <h3>Exciting Prizes &amp; Awards</h3>
                <p>
                  Prizes and recognition await journalists who tell biotech stories with truth,
                  evidence, and clarity.
                </p>
              </div>
            </div>
            <div className="rg-highlight-item">
              <span className="rg-hi-icon">
                <Megaphone size={20} aria-hidden="true" />
              </span>
              <div>
                <h3>Tell Your Story. Make Your Impact.</h3>
                <p>
                  Join the media movement shaping the future of African agriculture through factual
                  reporting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="rg-band rg-bg-mist">
        <div className="rg-wrap">
          <div className="rg-section-head rg-reveal">
            <span className="rg-kicker">
              <i aria-hidden="true" />
              Why participate
            </span>
            <h2 className="rg-heading">Why Participate in OMAs 2025?</h2>
          </div>

          <div className="rg-benefits-grid">
            {BENEFITS.map(({ icon: Icon, title, description }, i) => (
              <article
                key={title}
                className="rg-benefit-card rg-reveal"
                style={delay(i * 0.08)}
              >
                <span className="rg-round-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="rg-band">
        <div className="rg-wrap">
          <div className="rg-section-head rg-reveal">
            <span className="rg-kicker">
              <i aria-hidden="true" />
              Categories
            </span>
            <h2 className="rg-heading">Award Categories</h2>
            <p className="rg-section-sub">
              Compete in one of four media categories based on your area of expertise.
            </p>
          </div>

          <div className="rg-cat-info-grid">
            {CATEGORIES.map(({ icon: Icon, title, description }, i) => (
              <article
                key={title}
                className="rg-cat-info-card rg-reveal"
                style={delay(i * 0.08)}
              >
                <span className="rg-round-icon is-lime">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>

          <div className="rg-note-bar rg-reveal">
            <Award size={20} aria-hidden="true" />
            <p>The overall winner receives both their category award and the grand prize.</p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="rg-band rg-bg-mist">
        <div className="rg-wrap">
          <div className="rg-section-head rg-reveal">
            <span className="rg-kicker">
              <i aria-hidden="true" />
              Schedule
            </span>
            <h2 className="rg-heading">Important Dates</h2>
          </div>

          <ol className="rg-timeline">
            {TIMELINE.map((item, i) => (
              <li
                key={item.event}
                className={`rg-timeline-item ${item.status} rg-reveal`}
                style={delay(i * 0.08)}
              >
                <span className="rg-timeline-dot">
                  <Clock size={14} aria-hidden="true" />
                </span>
                <div className="rg-timeline-body">
                  <span className="rg-timeline-date">
                    <Calendar size={13} aria-hidden="true" />
                    {item.date}
                  </span>
                  <h3>{item.event}</h3>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Eligibility */}
      <section className="rg-band">
        <div className="rg-wrap">
          <div className="rg-section-head rg-reveal">
            <span className="rg-kicker">
              <i aria-hidden="true" />
              Requirements
            </span>
            <h2 className="rg-heading">Eligibility Requirements</h2>
          </div>

          <div className="rg-elig-grid">
            <div className="rg-elig-card rg-reveal">
              <h3>Who Can Apply?</h3>
              <ul>
                <li>RMC-accredited journalists and reporters.</li>
                <li>Reporters covering agricultural biotechnology topics.</li>
                <li>
                  Digital content creators focusing on agricultural biotechnology and innovation in
                  Rwanda.
                </li>
                <li>
                  Media practitioners with work published during the eligible period (August 2024
                  to August 2025).
                </li>
              </ul>
            </div>

            <div className="rg-elig-card rg-reveal" style={delay(0.1)}>
              <h3>Story Requirements</h3>
              <ul>
                <li>Submit 3 stories with links from credible media sources.</li>
                <li>Include publication dates for each story.</li>
                <li>Provide transcripts for non-English stories.</li>
                <li>Include a 200-word summary and motivation for each story.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rg-cta-band">
        <div className="rg-wrap rg-cta-inner rg-reveal">
          <h2>Ready to Showcase Your Work?</h2>
          <p>
            Don't miss this opportunity to be recognized for your contribution to agricultural
            journalism in Rwanda. Registration is free and takes just a few minutes.
          </p>
          {!registrationSuccess && (
            <button
              type="button"
              className="rg-btn"
              onClick={() => setShowRegistrationForm(true)}
            >
              Start Your Application Now
              <span className="rg-btn-icon">
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </button>
          )}
        </div>
      </section>

      {showRegistrationForm && (
        <RegistrationForm
          onClose={() => setShowRegistrationForm(false)}
          onSuccess={handleRegistrationSuccess}
        />
      )}
    </div>
  );
}