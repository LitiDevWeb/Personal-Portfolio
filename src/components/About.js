import React from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";
import { profile, education, languages } from "../data/portfolio";
import "./About.css";

const valueIcons = ["layers", "shield", "check"];
const logoSrc = `${process.env.PUBLIC_URL}/logo.png`;

export default function About() {
  const { t, lang } = usePortfolio();
  const about = t.about;
  const heading = t.sections.about;

  const facts = [
    {
      icon: "mapPin",
      label: about.facts.location,
      value: profile.location[lang],
    },
    {
      icon: "briefcase",
      label: about.facts.experience,
      value: `+ ${profile.years} ${t.hero.years}`,
    },
    {
      icon: "globe",
      label: about.facts.languages,
      value: languages.map((item) => item.name[lang]).join(" · "),
    },
  ];

  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          lead={heading.lead}
        />

        <div className="about__grid">
          <Reveal className="about__prose">
            <p>{about.p1}</p>
            <p>{about.p2}</p>
            <p>{about.p3}</p>
            <p className="about__prose-strong">{about.p4}</p>
          </Reveal>

          <Reveal delay={120} className="about__card card">
            <div className="about__card-head">
              <img
                className="about__card-logo"
                src={logoSrc}
                alt=""
                aria-hidden="true"
              />
              <div>
                <strong>{profile.name}</strong>
                <span>{profile.role[lang]}</span>
              </div>
            </div>

            <dl className="about__facts">
              {facts.map((fact) => (
                <div className="about__fact" key={fact.label}>
                  <Icon name={fact.icon} size={16} />
                  <div>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                </div>
              ))}
              <div className="about__fact">
                <Icon name="sparkles" size={16} />
                <div>
                  <dt>{about.facts.availability}</dt>
                  <dd>
                    <span className="about__online" aria-hidden="true" />
                    {about.availabilityValue}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="about__badge">
              <Icon name="graduation" size={16} />
              {about.badge}
            </div>
          </Reveal>
        </div>

        <div className="about__values">
          {about.values.map((value, index) => (
            <Reveal
              key={value.title}
              delay={index * 90}
              className="about__value"
            >
              <span className="about__value-icon">
                <Icon name={valueIcons[index % valueIcons.length]} size={18} />
              </span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="about__details">
          <Reveal className="about__detail">
            <h3 className="about__detail-title">
              <Icon name="graduation" size={17} />
              {about.educationTitle}
            </h3>
            <ul className="about__education">
              {education.map((item) => (
                <li key={item.id}>
                  <div className="about__education-head">
                    <strong>{item.degree[lang]}</strong>
                    <span className="chip">{item.level}</span>
                  </div>
                  <p>{item.field[lang]}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={90} className="about__detail">
            <h3 className="about__detail-title">
              <Icon name="message" size={17} />
              {about.languagesTitle}
            </h3>
            <ul className="about__languages">
              {languages.map((item) => (
                <li key={item.name.en}>
                  <div className="about__language-head">
                    <strong>{item.name[lang]}</strong>
                    <span>{item.label[lang]}</span>
                  </div>
                  <div className="about__dots" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((dot) => (
                      <span
                        key={dot}
                        className={dot <= item.level ? "is-on" : ""}
                      />
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
