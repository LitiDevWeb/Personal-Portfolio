import React, { useEffect, useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { usePortfolio } from "../context/PortfolioContext";
import { profile, stats } from "../data/portfolio";
import { generateCV } from "../utils/generateCV";
import "./Hero.css";

function useTypewriter(words) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setText("");
    setDeleting(false);
    setWordIndex(0);
  }, [words]);

  useEffect(() => {
    const word = words[wordIndex % words.length];
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      setText(word);
      return undefined;
    }

    let delay = deleting ? 28 : 58;
    if (!deleting && text === word) delay = 2100;
    if (deleting && text === "") delay = 240;

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setWordIndex((current) => (current + 1) % words.length);
        return;
      }
      setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, wordIndex, words]);

  return text;
}

function Line({ n, children }) {
  return (
    <span className="code__line">
      <span className="code__num" aria-hidden="true">
        {String(n).padStart(2, "0")}
      </span>
      <span className="code__code">{children}</span>
    </span>
  );
}

export default function Hero() {
  const { t, lang } = usePortfolio();
  const typed = useTypewriter(profile.heroRoles[lang]);

  const goTo = (id) => () => {
    const node = document.getElementById(id);
    if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="hero" id="home">
      <div className="container hero__inner">
        <div className="hero__content">
          <Reveal className="hero__status">
            <span className="hero__pulse" aria-hidden="true" />
            {t.hero.available}
          </Reveal>

          <Reveal delay={60}>
            <p className="hero__greeting">
              {t.hero.greeting}
              <span className="hero__cursor" aria-hidden="true" />
            </p>
          </Reveal>

          <Reveal delay={110}>
            <h1 className="hero__title">
              <span className="hero__title-line">{profile.firstName}</span>
              <span className="hero__title-line text-gradient">
                {profile.lastName}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero__role" aria-label={profile.heroRoles[lang][0]}>
              <span className="hero__prompt" aria-hidden="true">
                &gt;
              </span>
              {typed}
              <span className="hero__caret" aria-hidden="true" />
            </p>
          </Reveal>

          <Reveal delay={210}>
            <p className="hero__intro">{t.hero.intro}</p>
          </Reveal>

          <Reveal delay={260} className="hero__actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={goTo("contact")}
            >
              <Icon name="send" size={17} />
              {t.actions.contact}
            </button>
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() => generateCV(lang)}
            >
              <Icon name="download" size={17} />
              {t.actions.cv}
            </button>
          </Reveal>

          <Reveal delay={310} className="hero__meta">
            <a href={`mailto:${profile.email}`} className="hero__meta-item">
              <Icon name="mail" size={15} />
              {profile.email}
            </a>
            <span className="hero__meta-sep" aria-hidden="true" />
            <a href={profile.phoneHref} className="hero__meta-item">
              <Icon name="phone" size={15} />
              {profile.phone}
            </a>
            <span className="hero__meta-sep" aria-hidden="true" />
            <span className="hero__meta-item">
              <Icon name="mapPin" size={15} />
              {profile.location[lang]}
            </span>
          </Reveal>

          <Reveal delay={360} className="hero__stats">
            {stats.slice(0, 3).map((stat) => (
              <div className="hero__stat" key={stat.value}>
                <strong>{stat.value}</strong>
                <span>{stat.label[lang]}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal delay={200} className="hero__visual">
          <div className="code">
            <div className="code__bar">
              <span className="code__dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="code__tab">
                <Icon name="terminal" size={13} />
                {t.hero.codeTab}
              </span>
              <span className="code__lang">Java 25</span>
            </div>

            <pre className="code__body">
              <code>
                <Line n={1}>
                  <span className="tok-ann">@RestController</span>
                </Line>
                <Line n={2}>
                  <span className="tok-ann">@RequestMapping</span>
                  <span className="tok-punc">(</span>
                  <span className="tok-str">"/api/v1/profile"</span>
                  <span className="tok-punc">)</span>
                </Line>
                <Line n={3}>
                  <span className="tok-key">public class</span>{" "}
                  <span className="tok-type">Developer</span>{" "}
                  <span className="tok-punc">{"{"}</span>
                </Line>
                <Line n={4} />
                <Line n={5}>
                  {"  "}
                  <span className="tok-key">private final</span>{" "}
                  <span className="tok-type">String</span> name ={" "}
                  <span className="tok-str">"Litissia Hadjout"</span>
                  <span className="tok-punc">;</span>
                </Line>
                <Line n={6}>
                  {"  "}
                  <span className="tok-key">private final int</span> experience
                  = <span className="tok-num">5</span>
                  <span className="tok-punc">;</span>
                </Line>
                <Line n={7} />
                <Line n={8}>
                  {"  "}
                  <span className="tok-ann">@GetMapping</span>
                  <span className="tok-punc">(</span>
                  <span className="tok-str">"/stack"</span>
                  <span className="tok-punc">)</span>
                </Line>
                <Line n={9}>
                  {"  "}
                  <span className="tok-key">public</span>{" "}
                  <span className="tok-type">Stack</span>
                  <span className="tok-punc">&lt;</span>
                  <span className="tok-type">String</span>
                  <span className="tok-punc">&gt;</span> stack
                  <span className="tok-punc">() {"{"}</span>
                </Line>
                <Line n={10}>
                  {"    "}
                  <span className="tok-key">return</span>{" "}
                  <span className="tok-type">Stack</span>
                  <span className="tok-punc">.</span>
                  <span className="tok-fn">of</span>
                  <span className="tok-punc">(</span>
                  <span className="tok-str">"Java"</span>
                  <span className="tok-punc">, </span>
                  <span className="tok-str">"Spring Boot"</span>
                  <span className="tok-punc">, </span>
                  <span className="tok-str">"Angular"</span>
                  <span className="tok-punc">);</span>
                </Line>
                <Line n={11}>{"  }"}</Line>
                <Line n={12}>
                  <span className="tok-punc">{"}"}</span>
                </Line>
              </code>
            </pre>

            <div className="code__footer">
              <span className="code__ok">
                <Icon name="check" size={13} />
                {t.hero.terminal}
              </span>
              <span className="code__time">0.42s</span>
            </div>
          </div>

          <div className="hero__float hero__float--a" aria-hidden="true">
            <span className="hero__float-icon">
              <Icon name="server" size={16} />
            </span>
            <span>
              <strong>Spring Boot</strong>
              <small>REST API</small>
            </span>
          </div>

          <div className="hero__float hero__float--b" aria-hidden="true">
            <span className="hero__float-icon">
              <Icon name="code" size={16} />
            </span>
            <span>
              <strong>Angular</strong>
              <small>TypeScript</small>
            </span>
          </div>

          <div className="hero__stack">
            <span className="hero__stack-label">{t.hero.stackLabel}</span>
            <div className="hero__stack-chips">
              {profile.stack.map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>

        </Reveal>
      </div>

      <button
        type="button"
        className="hero__scroll"
        onClick={goTo("about")}
        aria-label={t.hero.scroll}
      >
        <Icon name="arrowDown" size={16} />
        <span>{t.hero.scroll}</span>
      </button>
    </section>
  );
}
