import React from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";
import { experiences } from "../data/portfolio";
import "./Experience.css";

export default function Experience() {
  const { t, lang } = usePortfolio();
  const heading = t.sections.experience;

  return (
    <section className="section xp" id="experience">
      <div className="container">
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          lead={heading.lead}
        />

        <div className="xp__timeline">
          {experiences.map((job, index) => (
            <Reveal key={job.id} delay={index * 80} className="xp__item">
              <div className="xp__rail" aria-hidden="true">
                <span className="xp__dot" />
              </div>

              <article className="xp__card card">
                <header className="xp__head">
                  <div className="xp__heading">
                    <h3 className="xp__role">{job.role[lang]}</h3>
                    <p className="xp__company">
                      {job.company}
                      <span className="chip">{job.tag[lang]}</span>
                    </p>
                  </div>
                </header>

                <p className="xp__project">
                  <span className="xp__project-label">
                    {t.experience.mission}
                  </span>
                  <strong>{job.project}</strong>
                  <span className="xp__project-desc">
                    {job.projectLabel[lang]}
                  </span>
                </p>

                <p className="xp__summary">{job.summary[lang]}</p>

                <div className="xp__block">
                  <h4 className="xp__block-title">
                    {t.experience.achievements}
                  </h4>
                  <ul className="xp__list">
                    {job.achievements[lang].map((item) => (
                      <li key={item}>
                        <Icon name="check" size={14} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="xp__block">
                  <h4 className="xp__block-title">{t.experience.stack}</h4>
                  <div className="xp__stack">
                    {job.stack.map((tech) => (
                      <span className="chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
