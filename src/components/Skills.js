import React from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";
import { skillGroups, softSkills } from "../data/portfolio";
import "./Skills.css";

export default function Skills() {
  const { t, lang } = usePortfolio();
  const heading = t.sections.skills;

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          lead={heading.lead}
        />

        <div className="skills__grid">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              delay={index * 80}
              className="skills__card card"
            >
              <div className="skills__head">
                <span className="skills__icon">
                  <Icon name={group.icon} size={19} />
                </span>
                <div>
                  <h3>{group.title[lang]}</h3>
                  <p>{group.description[lang]}</p>
                </div>
              </div>

              <ul className="skills__list">
                {group.items.map((item) => (
                  <li className="skills__item" key={item.name}>
                    <div className="skills__row">
                      <span className="skills__name">{item.name}</span>
                      <span className="skills__value" aria-hidden="true">
                        {item.level}
                      </span>
                    </div>
                    <div
                      className="skills__bar"
                      role="progressbar"
                      aria-label={`${item.name} — ${t.skills.level}`}
                      aria-valuenow={item.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <span
                        className="skills__bar-fill"
                        style={{ "--level": `${item.level}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="skills__soft">
          <Reveal className="skills__soft-head">
            <h3>{t.skills.softTitle}</h3>
            <p>{t.skills.softLead}</p>
          </Reveal>

          <div className="skills__soft-grid">
            {softSkills.map((skill, index) => (
              <Reveal
                key={skill.title.en}
                delay={index * 60}
                className="skills__soft-card"
              >
                <span className="skills__soft-icon">
                  <Icon name={skill.icon} size={17} />
                </span>
                <div>
                  <h4>{skill.title[lang]}</h4>
                  <p>{skill.text[lang]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
