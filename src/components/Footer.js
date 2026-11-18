import React from "react";
import Icon from "./Icons";
import { usePortfolio } from "../context/PortfolioContext";
import { profile } from "../data/portfolio";
import "./Footer.css";

const sections = [
  "about",
  "experience",
  "skills",
  "projects",
  "certifications",
  "contact",
];

const logoSrc = `${process.env.PUBLIC_URL}/logo.png`;

export default function Footer() {
  const { t, lang } = usePortfolio();
  const year = new Date().getFullYear();

  const go = (id) => (event) => {
    event.preventDefault();
    const node = document.getElementById(id);
    if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const elsewhere = [
    { label: "GitHub", href: profile.github, icon: "github", external: true },
    {
      label: "LinkedIn",
      href: profile.linkedin,
      icon: "linkedin",
      external: true,
    },
    { label: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
    { label: profile.phone, href: profile.phoneHref, icon: "phone" },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a
              href="#home"
              className="footer__logo"
              onClick={go("home")}
              aria-label={profile.name}
            >
              <img
                className="footer__logo-img"
                src={logoSrc}
                alt=""
                aria-hidden="true"
              />
              <span className="footer__identity">
                <strong>{profile.name}</strong>
                <small>{profile.role[lang]}</small>
              </span>
            </a>
            <div className="footer__socials">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Icon name="github" size={16} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" size={16} />
              </a>
              <a href={`mailto:${profile.email}`} aria-label={t.actions.email}>
                <Icon name="mail" size={16} />
              </a>
            </div>
          </div>

          <nav className="footer__col" aria-label={t.footer.nav}>
            <h2 className="footer__col-title">{t.footer.nav}</h2>
            <ul className="footer__links">
              {sections.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={go(id)}>
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__col-title">{t.footer.elsewhere}</h2>
            <ul className="footer__links">
              {elsewhere.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    {...(item.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    <Icon name={item.icon} size={14} />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} {profile.name}. {t.footer.rights}.
          </p>
          <p className="footer__built">{t.footer.built}</p>
          <a
            href="#home"
            className="footer__to-top"
            onClick={go("home")}
            aria-label={t.actions.backToTop}
          >
            <Icon name="arrowUp" size={15} />
            <span>{t.actions.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
