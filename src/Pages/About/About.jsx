import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaBuilding,
  FaBullseye,
  FaChevronRight,
  FaEye,
  FaHandsHelping,
  FaPlay,
  FaTimes,
} from 'react-icons/fa';

import happy from '../../assets/newAsset.jpeg';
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
import rab from '../../assets/Rab.jpg';
import aatf from '../../assets/AATF.jpg';
import rmc from '../../assets/rmc.jpg';

import Partner from '../../components/Partners/Partners';
import './About.css';

// Remove titles so the monogram uses real initials ("Dr. Jean Pierre" -> "JP")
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

function TeamCard({ name, Institution, role, bio, image }) {
  const [open, setOpen] = useState(false);

  // Photos named "nopic" are the generic silhouette: show a monogram instead
  const hasPhoto = image && !String(image).toLowerCase().includes('nopic');

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const Photo = ({ className }) =>
    hasPhoto ? (
      <img className={className} src={image} alt={name} loading="lazy" />
    ) : (
      <div className={`${className} tc-monogram`} aria-hidden="true">
        {getInitials(name)}
      </div>
    );

  return (
    <>
      <article className="tc-card">
        <div className="tc-photo">
          <Photo className="tc-photo-media" />
          <span className="tc-bar" />
        </div>

        <div className="tc-body">
          <h3 className="tc-name">{name}</h3>

          <p className="tc-inst">
            <FaBuilding className="tc-inst-icon" />
            <span>{Institution}</span>
          </p>

          <p className="tc-role">{role}</p>

          <p className="tc-bio">{bio}</p>

          <button type="button" className="tc-btn" onClick={() => setOpen(true)}>
            View profile <FaArrowRight />
          </button>
        </div>
      </article>

      {open &&
        createPortal(
          <div
            className="tc-modal"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={name}
          >
            <div className="tc-modal-box" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="tc-close"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                <FaTimes />
              </button>

              <div className="tc-modal-head">
                <Photo className="tc-modal-photo" />
                <div>
                  <h3 className="tc-modal-name">{name}</h3>
                  <p className="tc-modal-role">{role}</p>
                  <p className="tc-inst tc-inst-modal">
                    <FaBuilding className="tc-inst-icon" />
                    <span>{Institution}</span>
                  </p>
                </div>
              </div>

              <div className="tc-modal-bio">{bio}</div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

const BOARD_MEMBERS = [
  {
    name: 'Dr. Telesphore Ndabamenye -Chairman',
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
    name: 'Dr. Patrick Karangwa ',
    Institution: 'Ministry of Agriculture and Animal Resources (MINAGRI)',
    role: 'DG- Agriculture Modernization - Member',
    bio: 'Dr. Patrick Karangwa is the Director General of Agriculture Modernization for the Ministry of Agriculture and Animal Resources of Rwanda since January 2023 He has got significant experience serving in senior leadership positions, including having been the Director General of Rwanda Agriculture and Animal Resources Development Board (RAB) for five years (2018-2023) and the Head of Research Department in RAB (2015-2018). He served on Boards of various organisations, including the Association for Strengthening Agricultural Research in East and Central Africa (ASARECA).He has also worked for the Food and Agriculture Organization (FAO) of the United Nations as a consultant and served as the Country Representative of the Agricultural Biotechnology Network in Africa (ABNETA) - an FAO’s initiative. Dr. Karangwa has got over 15 years of experience as an agricultural research scientist, during which he published scientific works in refereed journals, books, and international conferences, and written several fund winning projects for Rwanda’s Agriculture Transformation. These include the project “Development of Market Responsive Plant Varieties and Seed Systems” which made major contributions towards the ending of seed importation under Government subsidy. Dr. Karangwa has also lectured in higher learning institutions at University of Rwanda (UR) and the Institut d’Enseignment Superieur (INES).A PhD holder in Plant Pathology from the University of Stellenbosch, South Africa, he also holds Master’s and Bachelor’s degrees in Biotechnology from the University of Wageningen, the Netherlands and the University of Rwanda, respectively, and pursues the Global Master of Business Administration (Entrepreneurship and Innovation Specialism) of the University of London.',
    image: pazzo,
  },
  {
    name: 'Prof.Jean Baptiste  Muhinyuza ',
    Institution: 'University of Rwanda (UR)',
    role: 'Associate Professor - Member',
    bio: 'Jean-Baptiste Muhinyuza is an Associate Professor at the University of Rwanda, specializing in plant breeding and genetics. He has extensive experience in research and teaching, focusing on crops like Irish potato.',
    image: jean,
  },
  {
    name: 'Mr. Emmanuel Mugisha Muvunyi',
    Institution: 'Rwanda Media Commission (RMC)',
    role: 'Executive secretary - Member',
    bio: 'Mr. Emmanuel serves as the Executive Secretary of the Rwanda Media Commission, a Journalist autoregulatory institution. Among his duties, Mugisha support capacity building of media personnel around the issues of debunking miss information and disinformation activities around the use of agricultural technologies.',
    image: emmanuel,
  },
  {
    name: 'Dr. Esperance Munganyinka ',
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
    name: 'Dr. Jean Pierre Munyampundu ',
    Institution: 'Rwanda Foods and Drugs Authority (RFDA)',
    role: 'Division Manager - Member',
    bio: 'Dr. Munyampundu is a highly accomplished scientist with a PhD in Molecular Plant Pathology and extensive experience in teaching and research at the University of Rwanda. His expertise spans molecular biology, biotechnology, and infectious diseases, with international research experience in China, UK, and Belgium, and a current focus on host-pathogen interactions..',
    image: piere,
  },
  {
    name: 'Mr. Eric Mbonigaba',
    Institution: 'Private Sector Federation (PSF).',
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
    name: 'Mr. Charles Semahoro ',
    Institution: 'Rwanda Agriculture and Animal Resource Development Board (RAB)',
    role: 'Finance support',
    bio: 'Mr. SEMAHORO, is the Forum finance advisor. He deals with financial reporting, budgeting and human resources facilitation on behind of the Forum after his role at RAB. ',
    image: nopic,
  },
  {
    name: 'Mr. Emmanuel Mugisha Muvunyi',
    Institution: 'Rwanda Media Commission (RMC)',
    role: 'Mass Media Mobilization Outreach Advisor',
    bio: 'Mr. Emmanuel serves as the advisor for mass media and outreach programs for the Forum. Among his duties, Mugisha support capacity building of media personnel around the issues of debunking miss information and disinformation activities around the use of agricultural technologies.',
    image: emmanuel,
  },
  {
    name: 'Mr. Pacifique Nshimiyimana',
    Institution: ' Alliance for Science Rwanda (AfS-Rwanda)',
    role: 'Biotechnology and Science Communication Advisor',
    bio: 'Mr. Pacifique is a biotechnologist, and a social entrepreneur with an extensive experience in market systems development. He is an alumnus of the Cornell University Global Leadership Program in areas of science and agriculture communication. As a farmer, Mr. Pacifique is also a member of the Global Farmer Network (GFN).',
    image: pacy,
  },
  {
    name: 'Ms. Gisele Ndizeye ',
    Institution: 'VIRCA Plus',
    role: ' OFAB Rwanda Chapter Secretary. ',
    bio: 'Gisele is former journalist at TV7 Rwanda and an alumnus of the Cornell University Global Leadership Program. She is serving the Forum as well as the VircaPlus project communication, a project working on the 1st virus resistant cassava variety in Rwanda.',
    image: gisele,
  },
  {
    name: 'Ms. Agape Nduwamungu ',
    Institution: 'VIRCA Plus',
    role: 'Digital Communications Assistant',
    bio: 'Ms. Agape NDUWAMUNGU holds a Bachelor of Science degree in Computer Science from Daystar University, Kenya. In her current role, she assumes responsibility for overseeing all IT-related services for the forum, in addition to administrative duties. Furthermore, she plays a pivotal role as an Administrative Assistant in the VIRCA Deployment Project in Rwanda.',
    image: agape,
  },
  {
    name: 'Ms. Mediatrice Hatungimana ',
    Institution: 'Rwanda Agriculture and Animal Resources Development Board (RAB)',
    role: 'Microbiologist A.Research Fellow ',
    bio: 'Mediatrice holds a Master of Science degree in Agriculture Microbiology and serves as an Agricultural Scientist with the Forum in promoting agriculture biotechnology, contributing to the creation of enabling the environment of biotechnology research,development and enhancing food security.',
    image: mediatrice,
  },
];

const PILLARS = [
  {
    id: 'mission',
    title: 'OUR MISSION',
    icon: FaBullseye,
    text: 'OFAB Rwanda Chapter seeks to enhance knowledge sharing and awareness on agricultural biotechnology that would raise understanding and appreciation of the technology and contribute to building an enabling environment for informed and timely decision-making.',
  },
  {
    id: 'vision',
    title: 'OUR VISION',
    icon: FaEye,
    text: 'The Forum intends to be the leading organization in the field of agricultural biotechnology in Rwanda, to promote the development of agricultural biotechnology and to foster a culture of innovation and entrepreneurship amongst the agricultural community.',
  },
  {
    id: 'approach',
    title: 'OUR APPROACH',
    icon: FaHandsHelping,
    text: 'Hosted by RAB in partnership with AATF, MINAGRI, Rwanda Media Commission, and Alliance for Science Rwanda, we bridge scientists, journalists, policymakers, and farmers through evidence-based dialogue and science communication.',
  },
];

const MILESTONES = [
  {
    year: '2021',
    title: 'OFAB RWANDA LAUNCHED',
    text: 'Launched on 27th October 2021 by AATF, MINAGRI, and RAB to advance agricultural biotechnology awareness.',
    image: happy,
    side: 'right',
  },
  {
    year: '2022',
    title: 'STAKEHOLDER & MEDIA FORUMS',
    text: 'Partnered with Rwanda Media Commission and Alliance for Science to equip journalists and policymakers with factual science communication.',
    image: emmanuel,
    side: 'left',
  },
  {
    year: '2023',
    title: 'VIRCA PLUS DEPLOYMENT',
    text: 'Supported outreach around virus-resistant cassava research and modern crop varieties transforming smallholder resilience.',
    image: athanas,
    side: 'right',
  },
  {
    year: '2024',
    title: 'NATIONAL BIOSAFETY & POLICY DIALOGUE',
    text: 'Brought together regulatory bodies, researchers, and private sector leaders to foster an enabling innovation environment.',
    image: Ndabamye,
    side: 'left',
  },
];

export default function Hub() {
  const [activePillar, setActivePillar] = useState('mission');

  return (
    <div className="about-page">
      {/* Hero Banner */}
      <section className="about-hero" style={{ backgroundImage: `url(${happy})` }}>
        <div className="about-hero-inner">
          <span className="about-hero-kicker">
            PROVIDING FACTUAL AGRICULTURAL BIOTECHNOLOGY INSIGHTS
          </span>
          <h1 className="about-hero-title">ABOUT US</h1>
        </div>
        <div className="about-crumbs">
          <div className="about-crumbs-inner">
            <Link to="/">HOME</Link>
            <FaChevronRight className="crumb-sep" />
            <span>ABOUT US</span>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="about-intro">
        <div className="about-intro-media">
          <div className="about-since">
            <span>SINCE FROM 2021</span>
          </div>
          <img
            className="about-img"
            src={happy}
            alt="OFAB Rwanda Chapter agricultural biotechnology stakeholders"
          />
        </div>

        <div className="about-intro-text">
          <span className="about-label">ABOUT US</span>
          <h2 className="story-head">TRANSFORMED AGRICULTURE THROUGH BIOTECHNOLOGY</h2>
          <p className="story-text">
            OFAB is an informative platform that brings together stakeholders in the field of Biotechnology and the public to enable interactions, sharing, and exchange of knowledge, experiences, contacts, and exploring new avenues of bringing the benefits of biotechnology to the Agricultural sector.
          </p>
          <p className="story-text">
            On the 27th of October, 2021, African Agricultural Technology Foundation (AATF) in partnership with the Ministry of Agriculture and Animal Resources and Rwanda Agriculture and Animal Resources Development Board (RAB), launched OFAB-Rwanda Chapter with a mission to enhance knowledge sharing and awareness on Agricultural Biotechnology that would raise understanding and appreciation of the technology. OFAB-Rwanda Chapter is hosted by RAB and implements its activities through the partnership of Rwanda Media Commission and Alliance for Science Rwanda in the efforts to achieve its vision and mission.
          </p>
          <a href="#programming-committee" className="about-cta-btn">
            MEET THE TEAM <FaArrowRight />
          </a>
        </div>
      </section>

      {/* 3-Column Mission / Vision / Approach Cards */}
      <section className="visionmission">
        <div className="vm-grid">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const isActive = activePillar === pillar.id;
            return (
              <div
                key={pillar.id}
                className={`mission-card ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActivePillar(pillar.id)}
                onClick={() => setActivePillar(pillar.id)}
              >
                <div className="mission-icon">
                  <Icon />
                </div>
                <h3>{pillar.title}</h3>
                <p className="mission-desc">{pillar.text}</p>
                <span className="mission-arrow" aria-hidden="true">
                  <FaArrowRight />
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full-Width Value Banner + Floating Partners Card */}
      <section className="value-band" style={{ backgroundImage: `url(${happy})` }}>
        <div className="value-band-inner">
          <a href="#programming-committee" className="value-play-btn" aria-label="Explore OFAB Rwanda">
            <FaPlay />
          </a>
          <h2 className="value-title">
            WITH SCIENCE & EVIDENCE-BASED DIALOGUE WE CREATE VALUE FOR AGRICULTURE
          </h2>
        </div>
      </section>

      <div className="partners-float-wrap">
        <div className="partner-section">
          <Partner logo={rab} link="https://www.rab.gov.rw/" className="rab" />
          <Partner logo={Allance} link="https://allianceforscience.org/" />
          <Partner logo={aatf} link="https://www.aatf-africa.org/" />
          <Partner logo={rmc} link="http://rmc.org.rw/" />
        </div>
      </div>

      {/* Milestones Timeline */}
      <section className="timeline-section">
        <div className="timeline-header">
          <span className="about-label">OUR JOURNEY</span>
          <h2 className="team-section-title">CHAPTER MILESTONES</h2>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-spine" aria-hidden="true" />
          {MILESTONES.map((item) => (
            <div key={item.year} className={`timeline-row timeline-${item.side}`}>
              <div className="timeline-card">
                <div className="timeline-img-wrap">
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.year}</span>
                  <div className="timeline-box">
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </div>
              </div>
              <div className="timeline-marker" aria-hidden="true">
                <span>{item.side === 'right' ? '»' : '«'}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Programming Committee */}
      <section id="programming-committee" className="team-block">
        <span className="about-label center-label">LEADERSHIP</span>
        <h2 className="team-section-title">PROGRAMMING COMMITTEE</h2>
        <div className="board">
          <div className="team-row">
            {BOARD_MEMBERS.slice(0, 3).map((member, index) => (
              <TeamCard
                key={index}
                name={member.name}
                Institution={member.Institution}
                role={member.role}
                bio={member.bio}
                image={member.image}
              />
            ))}
          </div>
          <div className="team-row">
            {BOARD_MEMBERS.slice(3).map((member, index) => (
              <TeamCard
                key={index}
                name={member.name}
                Institution={member.Institution}
                role={member.role}
                bio={member.bio}
                image={member.image}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Coordination Team */}
      <section className="team-block team-block-alt">
        <span className="about-label center-label">SECRETARIAT</span>
        <h2 className="team-section-title">CHAPTER COORDINATION TEAM MEMBERS</h2>
        <div className="assistants">
          <div className="team-row">
            {ASSISTANTS.map((member, index) => (
              <TeamCard
                key={index}
                name={member.name}
                Institution={member.Institution}
                role={member.role}
                bio={member.bio}
                image={member.image}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}