import React, { useMemo, useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProjectVisual from "./ProjectVisual";
import { usePortfolio } from "../context/PortfolioContext";
import { projects, profile } from "../data/portfolio";
import "./Projects.css";

const filters = ["all", "professional", "academic"];

function FeaturedProject({ project, index }) {
  const { t, lang } = usePortfolio();
  const link = project.link
    ? {
        href: project.link,
        label: project.linkLabel || t.projects.github,
        icon: project.linkIcon || "github",
      }
    : null;
  const alt = project.alt[lang];

  return (
    <Reveal delay={index * 80} className="proj">
      <div className="proj__visual">
        <ProjectVisual variant={project.visual} alt={alt} />
      </div>

      <div className="proj__content">
        <div className="proj__meta">
          <span className="chip proj__tag">
            {project.category === "academic"
              ? t.projects.academic
              : t.projects.professional}
          </span>
          {project.context ? (
            <span className="proj__context">{project.context[lang]}</span>
          ) : null}
        </div>

        <h3 className="proj__name">{project.name}</h3>
        {project.tagline ? (
          <p className="proj__tagline">{project.tagline[lang]}</p>
        ) : null}
        <p className="proj__desc">{project.description[lang]}</p>

        {project.highlights ? (
          <>
            <p className="proj__label">{t.projects.highlights}</p>
            <ul className="proj__highlights">
              {project.highlights[lang].map((item) => (
                <li key={item}>
                  <Icon name="arrowRight" size={13} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        {project.role ? (
          <p className="proj__role">
            <span>{t.projects.role}</span>
            {project.role[lang]}
          </p>
        ) : null}

        <p className="proj__label">{t.projects.stack}</p>
        <div className="proj__stack">
          {project.stack.map((tech) => (
            <span className="chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="proj__foot">
          {link ? (
            <a
              className="proj__link"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name={link.icon} size={15} />
              {link.label[lang]}
            </a>
          ) : (
            <span className="proj__private">
              <Icon name="lock" size={14} />
              {project.note ? project.note[lang] : t.projects.confidential}
            </span>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const { t } = usePortfolio();
  const heading = t.sections.projects;
  const [filter, setFilter] = useState("all");

  const featured = useMemo(
    () => projects.filter((project) => project.featured),
    []
  );

  const visibleFeatured =
    filter === "all"
      ? featured
      : featured.filter((project) => project.category === filter);

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          lead={heading.lead}
        />

        <div className="projects__filters" role="group" aria-label={heading.title}>
          {filters.map((key) => (
            <button
              type="button"
              key={key}
              className={`projects__filter ${filter === key ? "is-active" : ""}`}
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {t.actions[key]}
            </button>
          ))}
        </div>

        {visibleFeatured.length ? (
          <div className="proj__list">
            {visibleFeatured.map((project, index) => (
              <FeaturedProject
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        ) : null}

        <div className="projects__more">
          <a
            className="btn btn--ghost"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="github" size={16} />
            {t.projects.githubAll}
            <Icon name="arrowUpRight" size={14} />
          </a>
          <span className="projects__count">
            {String(projects.length).padStart(2, "0")} · {t.projects.count}
          </span>
        </div>
      </div>
    </section>
  );
}
