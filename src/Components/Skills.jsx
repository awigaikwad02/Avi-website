import React from "react";
import {
  SiTableau,
  SiMicrosoftexcel,
  SiPowerbi,
  SiSnowflake,
  SiSalesforce,
  SiPython,
  SiOpenai,
  SiJira,
} from "react-icons/si";
import {
  FiCpu,
  FiSearch,
  FiShuffle,
  FiTerminal,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { SectionTitle } from "./About";
import { skillCategories, focus } from "../data";

const icons = {
  sql: FiTerminal,
  python: SiPython,
  snowflake: SiSnowflake,
  etl: FiShuffle,
  powerbi: SiPowerbi,
  tableau: SiTableau,
  excel: SiMicrosoftexcel,
  salesforce: SiSalesforce,
  openai: SiOpenai,
  agent: FiZap,
  predict: FiTrendingUp,
  jira: SiJira,
};

const all = { id: "all", name: "All" };

export const Skills = () => {
  const [filter, setFilter] = React.useState("all");
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();
  const skills = skillCategories
    .filter((c) => filter === "all" || c.id === filter)
    .flatMap((c) => c.skills.map((s) => ({ ...s, category: c.name })))
    .filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.detail.toLowerCase().includes(q)
    );

  return (
    <section className="section section--alt" id="skills">
      <div className="container">
        <SectionTitle index="06" kicker="Skills" title={<>The <span className="hl">toolkit.</span></>} />

        <div className="skills__controls" data-aos="fade-up">
          <div className="segmented" role="group" aria-label="Filter skills">
            {[all, ...skillCategories].map((c) => (
              <button
                key={c.id}
                className={filter === c.id ? "is-active" : ""}
                onClick={() => setFilter(c.id)}
                aria-pressed={filter === c.id}
              >
                {c.name}
              </button>
            ))}
          </div>
          <label className="search">
            <FiSearch />
            <input
              type="search"
              placeholder="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search skills"
            />
          </label>
        </div>

        <div className="skills__grid">
          {skills.map((s) => {
            const Icon = icons[s.icon] || FiCpu;
            return (
              <div className="tile skill" key={`${s.category}-${s.name}`} tabIndex={0}>
                <Icon className="skill__icon" />
                <h3>{s.name}</h3>
                <p>{s.detail}</p>
              </div>
            );
          })}
          {skills.length === 0 && (
            <p className="skills__empty">No skills match "{query}".</p>
          )}
        </div>

        <div className="focus">
          <h3 className="focus__title" data-aos="fade-up">
            What I'm looking for next
          </h3>
          <div className="focus__grid">
            {focus.map((role, i) => (
              <div className="tile focus__item" key={role} data-aos="fade-up" data-aos-delay={i * 100}>
                <h4>{role}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
