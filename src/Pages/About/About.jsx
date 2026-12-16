import { Fragment, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaBuilding,
  FaBullseye,
  FaCalendarAlt,
  FaChevronRight,
  FaEye,
  FaHandshake,
  FaHandsHelping,
  FaTimes,
} from 'react-icons/fa';

import heroImage from '../../assets/newAsset.jpeg';
import groupImage from '../../assets/shimo.jpg';
import valueImage from '../../assets/_72A2449.jpg';
import Ndabamye from '../../assets/NDABAMYE.jpg';
import jean from '../../assets/jean.jpeg';
import esperance from '../../assets/esperance.jpeg';
import pazzo from '../../assets/pazzo.jpg';
import niragire from '../../assets/niragire.jpeg';
import piere from '../../assets/jpierre.jpg';
import pacy from '../../assets/pacy.jpg';
import mboni from '../../assets/mboni.jpeg';
import athanas from '../../assets/Athanase.jpeg';
import nopic from '../../assets/nopic.jpg';
import robert from '../../assets/Robert.jpg';
import agape from '../../assets/agape.jpg';
import gisele from '../../assets/gisele.jpg';
import emmanuel from '../../assets/emmanuel.jpeg';
import mediatrice from '../../assets/media.jpg';
import Allance from '../../assets/alliance.jpg';
import rab from '../../assets/Rab.png';
import aatf from '../../assets/AATF.jpg';
import rmc from '../../assets/rmc.jpg';

import Partner from '../../components/Partners/Partners';
import './About.css';

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

// Same word-by-word split used on the Home page
const SplitText = ({ text }) => (
  <span aria-hidden="true">
    {text.split(' ').map((word, i, all) => (
      <Fragment key={i}>
        <span className="ab-word">
          <span className="ab-word-inner" style={{ '--c': i }}>
            {word}
          </span>
        </span>
        {i < all.length - 1 ? ' ' : ''}
      </Fragment>
    ))}
  </span>
);

const delay = (seconds) => ({ '--delay': `${seconds}s` });

// Scroll reveal: adds `is-visible` once an element enters the viewport
function useScrollReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const targets = root.querySelectorAll('.ab-reveal');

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

// "Dr. Jean Pierre" -> "JP" (titles removed so the monogram uses real initials)
const getInitials = (name = '') =>
  name
    .replace(/\b(mr|mrs|ms|dr|prof)\.?/gi, '')
    .replace(/-.*$/, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

/* ------------------------------------------------------------------ */
/*  Team card + profile modal                                          */
/* ------------------------------------------------------------------ */

// Defined at module level so it is not re-created on every render
function PersonPhoto({ name, image, className }) {
  // Photos named "nopic" are the generic silhouette: show a monogram instead
  const hasPhoto = image && !String(image).toLowerCase().includes('nopic');

  if (hasPhoto) {
    return <img className={className} src={image} alt={name} loading="lazy" />;
  }
  return (
    <div className={`${className} ab-monogram`} aria-hidden="true">
      {getInitials(name)}
    </div>
  );
}

function TeamCard({ name, Institution, role, bio, image, badge }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <article className="ab-card">
        <div className="ab-card-photo">
          <PersonPhoto name={name} image={image} className="ab-card-media" />
          {badge && <span className="ab-card-badge">{badge}</span>}
          <span className="ab-card-bar" />
        </div>

        <div className="ab-card-body">
          <h3 className="ab-card-name">{name}</h3>

          <p className="ab-card-inst">
            <FaBuilding aria-hidden="true" />
            <span>{Institution}</span>
          </p>

          <p className="ab-card-role">{role}</p>
          <p className="ab-card-bio">{bio}</p>

          <button type="button" className="ab-card-btn" onClick={() => setOpen(true)}>
            View profile <FaArrowRight aria-hidden="true" />
          </button>
        </div>
      </article>

      {open &&
        createPortal(
          <div
            className="ab-modal"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={name}
          >
            <div className="ab-modal-box" onClick={(e) => e.stopPropagation()}>
              <button
                ref={closeRef}
                type="button"
                className="ab-modal-close"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <FaTimes />
              </button>

              <div className="ab-modal-head">
                <PersonPhoto name={name} image={image} className="ab-modal-photo" />
                <div>
                  <h3 className="ab-modal-name">{name}</h3>
                  <p className="ab-modal-role">{role}</p>
                  <p className="ab-card-inst ab-card-inst-modal">
                    <FaBuilding aria-hidden="true" />
                    <span>{Institution}</span>
                  </p>
                </div>
              </div>

              <div className="ab-modal-bio">{bio}</div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const HIGHLIGHTS = [
  {
    icon: FaCalendarAlt,
    title: 'Launched in 2021',
    text: 'Launched on 27th October 2021 by AATF, MINAGRI and RAB.',
  },
  {
    icon: FaBuilding,
    title: 'Hosted by RAB',
    text: 'The Chapter is hosted by the Rwanda Agriculture and Animal Resources Development Board.',
  },
  {
    icon: FaHandshake,
    title: 'Partnership driven',
    text: 'Activities are delivered with Rwanda Media Commission and Alliance for Science Rwanda.',
  },
];

const PILLARS = [
  {
    id: 'mission',
    title: 'Our Mission',
    icon: FaBullseye,
    text: 'OFAB Rwanda Chapter seeks to enhance knowledge sharing and awareness on agricultural biotechnology that would raise understanding and appreciation of the technology and contribute to building an enabling environment for informed and timely decision-making.',
  },
  {
    id: 'vision',
    title: 'Our Vision',
    icon: FaEye,
    text: 'The Forum intends to be the leading organization in the field of agricultural biotechnology in Rwanda, to promote the development of agricultural biotechnology and to foster a culture of innovation and entrepreneurship amongst the agricultural community.',
  },
  {
    id: 'approach',
    title: 'Our Approach',
    icon: FaHandsHelping,
    text: 'Hosted by RAB in partnership with AATF, MINAGRI, Rwanda Media Commission, and Alliance for Science Rwanda, we bridge scientists, journalists, policymakers, and farmers through evidence-based dialogue and science communication.',
  },
];

const PARTNERS = [
  { logo: rab, name: 'Rwanda Agriculture and Animal Resources Development Board', link: 'https://www.rab.gov.rw/', className: 'rab' },
  { logo: Allance, name: 'Alliance for Science Rwanda', link: 'https://allianceforscience.org/' },
  { logo: aatf, name: 'African Agricultural Technology Foundation', link: 'https://www.aatf-africa.org/' },
  { logo: rmc, name: 'Rwanda Media Commission', link: 'http://rmc.org.rw/' },
];

const MILESTONES = [
  {
    year: '2021',
    title: 'OFAB Rwanda launched',
    text: 'Launched on 27th October 2021 by AATF, MINAGRI, and RAB to advance agricultural biotechnology awareness.',
  },
  {
    year: '2022',
    title: 'Stakeholder & media forums',
    text: 'Partnered with Rwanda Media Commission and Alliance for Science to equip journalists and policymakers with factual science communication.',
  },
  {
    year: '2023',
    title: 'VIRCA Plus deployment',
    text: 'Supported outreach around virus-resistant cassava research and modern crop varieties transforming smallholder resilience.',
  },
  {
    year: '2024',
    title: 'National biosafety & policy dialogue',
    text: 'Brought together regulatory bodies, researchers, and private sector leaders to foster an enabling innovation environment.',
  },
];

const BOARD_MEMBERS = [
  {
    name: 'Dr. Telesphore Ndabamenye',
    badge: 'Chairman',
    Institution: 'Rwanda Agriculture and Animal Resources Development Board (RAB)',
    role: 'Director General of Rwanda Agriculture and Animal Resources Development Board (RAB) - chairman',
    bio: 'Dr Telesphore Ndabamenye is appointed as Director General of Rwanda Agriculture and Animal Resources Development Board (RAB) since 2nd March 2023. Before this position, he served as Africa Regional Platform manager for Africa’s Food Systems Transformation for Food Action Alliance under the World Economic Forum, and Senior Advisor for Food Systems Transformation Agenda towards 2030 SDGs Agenda.',
    image: Ndabamye,
  },
  {
    name: 'Mr. Robert Rutayisire',
    Institution: 'Rwanda Biomedical Center (RBC)',
    role: 'Division Manager - Member',
    bio: 'Robert Rutayisire is the Division Manager at the Rwanda Biomedical Center, overseeing the National Reference Laboratory. He ensures the lab s excellence in diagnostics and testing services. With a wealth of experience in biomedical science, he has significantly advanced public health initiatives.Robert is committed to integrating innovative technologies into laboratory practices. He plays a vital role in maintaining the highest standards of accuracy and efficiency in medical diagnostics.',
    image: robert,
  },
  {
    name: 'Dr. Patrick Karangwa',
    Institution: 'Ministry of Agriculture and Animal Resources (MINAGRI)',
    role: 'DG- Agriculture Modernization - Member',
    bio: 'Dr. Patrick Karangwa is the Director General of Agriculture Modernization for the Ministry of Agriculture and Animal Resources of Rwanda since January 2023 He has got significant experience serving in senior leadership positions, including having been the Director General of Rwanda Agriculture and Animal Resources Development Board (RAB) for five years (2018-2023) and the Head of Research Department in RAB (2015-2018). He served on Boards of various organisations, including the Association for Strengthening Agricultural Research in East and Central Africa (ASARECA).He has also worked for the Food and Agriculture Organization (FAO) of the United Nations as a consultant and served as the Country Representative of the Agricultural Biotechnology Network in Africa (ABNETA) - an FAO’s initiative. Dr. Karangwa has got over 15 years of experience as an agricultural research scientist, during which he published scientific works in refereed journals, books, and international conferences, and written several fund winning projects for Rwanda’s Agriculture Transformation. These include the project “Development of Market Responsive Plant Varieties and Seed Systems” which made major contributions towards the ending of seed importation under Government subsidy. Dr. Karangwa has also lectured in higher learning institutions at University of Rwanda (UR) and the Institut d’Enseignment Superieur (INES).A PhD holder in Plant Pathology from the University of Stellenbosch, South Africa, he also holds Master’s and Bachelor’s degrees in Biotechnology from the University of Wageningen, the Netherlands and the University of Rwanda, respectively, and pursues the Global Master of Business Administration (Entrepreneurship and Innovation Specialism) of the University of London.',
    image: pazzo,
  },
  {
    name: 'Prof. Jean Baptiste Muhinyuza',
    Institution: 'University of Rwanda (UR)',
    role: 'Associate Professor - Member',
    bio: 'Jean-Baptiste Muhinyuza is an Associate Professor at the University of Rwanda, specializing in plant breeding and genetics. He has extensive experience in research and teaching, focusing on crops like Irish potato.',
    image: jean,
  },
  {
    // Also serves as Mass Media Mobilization Outreach Advisor on the coordination team.
    // Listed once here so the same person and bio do not appear twice.
    name: 'Mr. Emmanuel Mugisha Muvunyi',
    Institution: 'Rwanda Media Commission (RMC)',
    role: 'Executive secretary - Member · Mass Media Mobilization Outreach Advisor',
    bio: 'Mr. Emmanuel serves as the Executive Secretary of the Rwanda Media Commission, a Journalist autoregulatory institution. Among his duties, Mugisha support capacity building of media personnel around the issues of debunking miss information and disinformation activities around the use of agricultural technologies. He also serves as the advisor for mass media and outreach programs for the Forum.',
    image: emmanuel,
  },
  {
    name: 'Dr. Esperance Munganyinka',
    Institution: 'National Council for Science and Technology (NCST)',
    role: 'Director Head of National Research Innovation Fund Department - Member',
    bio: 'Dr. Esperance Munganyinka heads the Department of National Research Innovation Fund at Rwanda  National Council for Science and Technology. With over 12 years of research experience in biological and agricultural sciences, she has published extensively and developed strong project management and leadership skills.',
    image: esperance,
  },
  {
    name: 'Mr. Ildephonse Niragire',
    Institution: 'Rwanda Inspectorate, Competition and Consumer Protection Authority (RICA)',
    role: 'Ag. Director Farm Product and Processes Inspection Unit - Member',
    bio: 'Ildephonse NIRAGIRE, a Rwandan agricultural expert with an MSc from Ghent University, has over 13 years of experience in various roles from field officer to managerial positions. His career spans project management, international representation, and scientific writing, with involvement in EAC and COMESA working groups and participation in global events like the 2022 OECD seed schemes meeting.',
    image: niragire,
  },
  {
    name: 'Mr. Celestin Kabera',
    Institution: 'Rwanda Agriculture and Animal Resources Development Board (RAB)',
    role: 'CB Specialist - Member',
    bio: 'Celestin Kabera is associated with business incubation at the Rwanda Development Board. His role likely involves supporting and nurturing new businesses in Rwanda, contributing to the country economic growth and entrepreneurship ecosystem.',
    image: nopic,
  },
  {
    name: 'Mr. Amandin Rutayisire',
    Institution: 'Rwanda Environment Management Authority (REMA)',
    role: 'Biosafety Specialist - Member',
    bio: 'Amandin Rutayisire is a Rwandan scientist and environmentalist, likely focusing on environmental conservation and sustainability issues. His work probably combines scientific research with efforts to address environmental challenges in Rwanda or the broader region.',
    image: nopic,
  },
  {
    name: 'Dr. Jean Pierre Munyampundu',
    Institution: 'Rwanda Foods and Drugs Authority (RFDA)',
    role: 'Division Manager - Member',
    bio: 'Dr. Munyampundu is a highly accomplished scientist with a PhD in Molecular Plant Pathology and extensive experience in teaching and research at the University of Rwanda. His expertise spans molecular biology, biotechnology, and infectious diseases, with international research experience in China, UK, and Belgium, and a current focus on host-pathogen interactions.',
    image: piere,
  },
  {
    name: 'Mr. Eric Mbonigaba',
    Institution: 'Private Sector Federation (PSF)',
    role: 'Director of Private Sector Federation (PSF) - Member',
    bio: 'Eric Mbonigaba is a Project Coordinator and Director of Agriculture & Livestock at Private Sector Federation (PSF) in Rwanda. He coordinates agriculture and livestock projects, leads agribusiness activities for RCAL members, and organizes agribusiness associations within PSF.',
    image: mboni,
  },
];

const ASSISTANTS = [
  {
    name: 'Dr. Athanase Nduwumuremyi',
    Institution: 'Rwanda Agriculture and Animal Resource Development Board (RAB)',
    role: 'Chapter coordinator',
    bio: 'Coordinator of Roots & Tubers Program/ Senior Scientist at Rwanda Agriculture and Animal Resource Development Board (RAB), VIRCA Plus Rwanda Project coordinator and OFAB Rwanda Chapter Chairperson',
    image: athanas,
  },
  {
    name: 'Mr. Charles Semahoro',
    Institution: 'Rwanda Agriculture and Animal Resource Development Board (RAB)',
    role: 'Finance support',
    bio: 'Mr. SEMAHORO, is the Forum finance advisor. He deals with financial reporting, budgeting and human resources facilitation on behind of the Forum after his role at RAB.',
    image: nopic,
  },
  {
    name: 'Mr. Pacifique Nshimiyimana',
    Institution: 'Alliance for Science Rwanda (AfS-Rwanda)',
    role: 'Biotechnology and Science Communication Advisor',
    bio: 'Mr. Pacifique is a biotechnologist, and a social entrepreneur with an extensive experience in market systems development. He is an alumnus of the Cornell University Global Leadership Program in areas of science and agriculture communication. As a farmer, Mr. Pacifique is also a member of the Global Farmer Network (GFN).',
    image: pacy,
  },
  {
    name: 'Ms. Gisele Ndizeye',
    Institution: 'VIRCA Plus',
    role: 'OFAB Rwanda Chapter Secretary',
    bio: 'Gisele is former journalist at TV7 Rwanda and an alumnus of the Cornell University Global Leadership Program. She is serving the Forum as well as the VircaPlus project communication, a project working on the 1st virus resistant cassava variety in Rwanda.',
    image: gisele,
  },
  {
    name: 'Ms. Agape Nduwamungu',
    Institution: 'VIRCA Plus',
    role: 'Digital Communications Assistant',
    bio: 'Ms. Agape NDUWAMUNGU holds a Bachelor of Science degree in Computer Science from Daystar University, Kenya. In her current role, she assumes responsibility for overseeing all IT-related services for the forum, in addition to administrative duties. Furthermore, she plays a pivotal role as an Administrative Assistant in the VIRCA Deployment Project in Rwanda.',
    image: agape,
  },
  {
    name: 'Ms. Mediatrice Hatungimana',
    Institution: 'Rwanda Agriculture and Animal Resources Development Board (RAB)',
    role: 'Microbiologist A. Research Fellow',
    bio: 'Mediatrice holds a Master of Science degree in Agriculture Microbiology and serves as an Agricultural Scientist with the Forum in promoting agriculture biotechnology, contributing to the creation of enabling the environment of biotechnology research,development and enhancing food security.',
    image: mediatrice,
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function About() {
  const pageRef = useScrollReveal();

  return (
    <div className="ab-page" ref={pageRef}>
      {/* ===== Hero ===== */}
      <section className="ab-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="ab-hero-inner">
          <span className="ab-pill">
            <i className="ab-pill-dot" aria-hidden="true" />
            Providing factual agricultural biotechnology insights
          </span>
          <h1 className="ab-hero-title" aria-label="Transforming agriculture through biotechnology">
            <SplitText text="Transforming agriculture through biotechnology" />
          </h1>
          <p className="ab-hero-subtitle">
            Discover how OFAB Rwanda brings farmers, researchers, policymakers, and communities together through evidence-based agricultural biotechnology.
          </p>
        </div>
        <nav className="ab-crumbs" aria-label="Breadcrumb">
          <div className="ab-crumbs-inner">
            <Link to="/">Home</Link>
            <FaChevronRight className="ab-crumb-sep" aria-hidden="true" />
            <span aria-current="page">About Us</span>
          </div>
        </nav>
      </section>

      {/* ===== Highlights strip (overlaps hero, same pattern as Home) ===== */}
      <div className="ab-strip">
        {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className="ab-strip-item ab-reveal" style={delay(0.05 + i * 0.15)}>
            <span className="ab-strip-icon">
              <Icon aria-hidden="true" />
            </span>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        ))}
      </div>

      {/* ===== Intro ===== */}
      <section className="ab-band ab-intro" aria-labelledby="ab-intro-heading">
        <div className="ab-intro-grid">
          <div className="ab-intro-visual ab-reveal" data-anim="left">
            <img
              src={groupImage}
              alt="OFAB Rwanda agricultural biotechnology stakeholders"
              className="ab-intro-img"
            />
            <div className="ab-intro-badge">
              <span className="ab-intro-badge-icon">
                <FaCalendarAlt aria-hidden="true" />
              </span>
              <strong>Since 2021</strong>
              <span>OFAB Rwanda Chapter</span>
            </div>
          </div>

          <div className="ab-intro-text ab-reveal" style={delay(0.1)}>
            <span className="ab-kicker">
              <i aria-hidden="true" />
              Who we are
            </span>
            <h2 id="ab-intro-heading" className="ab-heading">
              Transformed agriculture through biotechnology
            </h2>
            <p>
              OFAB is an informative platform that brings together stakeholders in the field of Biotechnology and the public to enable interactions, sharing, and exchange of knowledge, experiences, contacts, and exploring new avenues of bringing the benefits of biotechnology to the Agricultural sector.
            </p>
            <p>
              On the 27th of October, 2021, African Agricultural Technology Foundation (AATF) in partnership with the Ministry of Agriculture and Animal Resources and Rwanda Agriculture and Animal Resources Development Board (RAB), launched OFAB-Rwanda Chapter with a mission to enhance knowledge sharing and awareness on Agricultural Biotechnology that would raise understanding and appreciation of the technology. OFAB-Rwanda Chapter is hosted by RAB and implements its activities through the partnership of Rwanda Media Commission and Alliance for Science Rwanda in the efforts to achieve its vision and mission.
            </p>
            <a href="#programming-committee" className="ab-cta">
              Meet the team
              <span className="ab-cta-icon">
                <FaArrowRight aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ===== Mission / Vision / Approach ===== */}
      <section className="ab-pillars" aria-labelledby="ab-pillars-heading">
        <div className="ab-pillars-inner">
          <h2 id="ab-pillars-heading" className="ab-section-title ab-reveal">
            What guides our work
          </h2>
          <div className="ab-pillars-grid">
            {PILLARS.map(({ id, title, icon: Icon, text }, i) => (
              <article key={id} className="ab-pillar ab-reveal" style={delay(0.1 + i * 0.15)}>
                <span className="ab-pillar-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Value banner + partners ===== */}
      <section className="ab-value" style={{ backgroundImage: `url(${valueImage})` }}>
        <div className="ab-value-inner ab-reveal" data-anim="zoom">
          <h2 className="ab-value-title">
            With science & evidence-based dialogue we create value for agriculture
          </h2>
        </div>
      </section>

      <div className="ab-partners-wrap ab-reveal" style={delay(0.1)}>
        <div className="ab-partners">
          {PARTNERS.map((p) => (
            <Partner key={p.link} logo={p.logo} name={p.name} link={p.link} className={p.className} />
          ))}
        </div>
      </div>

      {/* ===== Milestones ===== */}
      <section className="ab-band ab-timeline" aria-labelledby="ab-timeline-heading">
        <h2 id="ab-timeline-heading" className="ab-section-title ab-reveal">
          Chapter milestones
        </h2>

        <ol className="ab-timeline-list">
          {MILESTONES.map((item, i) => (
            <li
              key={item.year}
              className={`ab-milestone ${i % 2 === 0 ? 'is-right' : 'is-left'} ab-reveal`}
              data-anim={i % 2 === 0 ? 'right' : 'left'}
            >
              <span className="ab-milestone-year">{item.year}</span>
              <div className="ab-milestone-box">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ===== Programming committee ===== */}
      <section
        id="programming-committee"
        className="ab-band ab-team"
        aria-labelledby="ab-committee-heading"
      >
        <h2 id="ab-committee-heading" className="ab-section-title ab-reveal">
          Programming committee
        </h2>
        <div className="ab-team-grid">
          {BOARD_MEMBERS.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </section>

      {/* ===== Coordination team ===== */}
      <section
        className="ab-band ab-team ab-team-alt"
        aria-labelledby="ab-coordination-heading"
      >
        <h2 id="ab-coordination-heading" className="ab-section-title ab-reveal">
          Chapter coordination team
        </h2>
        <div className="ab-team-grid">
          {ASSISTANTS.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </section>
    </div>
  );
}