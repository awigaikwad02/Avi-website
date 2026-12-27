import React from "react";
import {
  FiArrowDownRight,
  FiArrowUpRight,
  FiCamera,
  FiDatabase,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from "react-icons/fi";
import {
  SiPowerbi,
  SiPython,
  SiSnowflake,
  SiSalesforce,
  SiOpenai,
  SiTableau,
  SiMicrosoftexcel,
} from "react-icons/si";
import { profile, skillCategories } from "../data";
import { RouteLink } from "../hooks/useRoute";
import profilePic from "../assets/profile.jpg";

const skills = skillCategories.flatMap((c) => c.skills.map((s) => s.name));
// Each half of the strip holds the list twice, so the loop also fills wide screens.
const marquee = [...skills, ...skills];

const tools = [
  { Icon: SiPowerbi, label: "Power BI" },
  { Icon: SiPython, label: "Python" },
  { Icon: SiSnowflake, label: "Snowflake" },
  { Icon: SiSalesforce, label: "Salesforce" },
  { Icon: SiOpenai, label: "OpenAI" },
  { Icon: SiTableau, label: "Tableau" },
  { Icon: FiDatabase, label: "SQL" },
  { Icon: SiMicrosoftexcel, label: "Excel" },
];

export const Hero = () => (
  <section className="hero" id="top">
    <div className="container hero__inner">
      <div className="hero__photo" data-aos="fade-up">
        <img
          src={profilePic}
          alt={profile.name}
          width="820"
          height="820"
          decoding="async"
        />
      </div>

      <p className="hero__status" data-aos="fade-up">
        <span className="pulse" /> {profile.title} @ Honeywell
        <span className="hero__sep" />
        <FiMapPin /> {profile.location}
      </p>
      <h1 className="hero__title" data-aos="fade-up" data-aos-delay="60">
        Avishkar <span className="hl">Gaikwad</span>
      </h1>
      <p className="hero__role" data-aos="fade-up" data-aos-delay="120">
        {profile.headline}
      </p>
      <p className="hero__tagline" data-aos="fade-up" data-aos-delay="180">
        {profile.tagline}
      </p>
      <div className="hero__cta" data-aos="fade-up" data-aos-delay="240">
        <a href="#contact" className="btn">
          Get in touch <FiArrowUpRight />
        </a>
        <a href="#projects" className="btn btn--ghost">
          See my work <FiArrowDownRight />
        </a>
      </div>
      <div className="hero__links" data-aos="fade-up" data-aos-delay="270">
        <a href={profile.github} target="_blank" rel="noreferrer" className="link-arrow">
          <FiGithub /> GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link-arrow">
          <FiLinkedin /> LinkedIn
        </a>
        <RouteLink to="/photos" className="link-arrow">
          <FiCamera /> My photos
        </RouteLink>
      </div>

      <ul className="toolbelt" aria-label="Core tools" data-aos="fade-up" data-aos-delay="300">
        {tools.map(({ Icon, label }) => (
          <li key={label} className="toolbelt__item" tabIndex={0}>
            <Icon aria-hidden="true" />
            <span className="toolbelt__label">{label}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...marquee, ...marquee].map((s, i) => (
          <span key={i}>{s}</span>
        ))}
      </div>
    </div>
  </section>
);
