import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";
import { allCertifications, certificationGroups } from "../data/certifications";
import "./Certifications.css";

const filterKeys = ["all", ...certificationGroups.map((group) => group.id)];

function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const { t, lang } = usePortfolio();
  const closeRef = useRef(null);
  const innerRef = useRef(null);
  const restoreRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    restoreRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (closeRef.current) closeRef.current.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (restoreRef.current && restoreRef.current.focus) {
        restoreRef.current.focus();
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
      } else if (event.key === "Tab") {
        const nodes = innerRef.current
          ? Array.from(
              innerRef.current.querySelectorAll("button:not([disabled])")
            )
          : [];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <div
        className="lightbox__inner"
        ref={innerRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox__bar">
          <p className="lightbox__title">
            <span>{item.label[lang]}</span>
            <em>
              {item.index} {t.certifications.of} {item.total}
            </em>
          </p>
          <button
            type="button"
            className="lightbox__close"
            ref={closeRef}
            onClick={onClose}
            aria-label={t.actions.closeLightbox}
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        <div className="lightbox__stage">
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={onPrev}
            aria-label={t.actions.previous}
          >
            <Icon name="chevronLeft" size={20} />
          </button>

          <img
            key={item.id}
            className="lightbox__image"
            src={item.src}
            alt={`${item.label[lang]} — ${t.certifications.count} ${item.index}`}
          />

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={onNext}
            aria-label={t.actions.next}
          >
            <Icon name="chevronRight" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}


export default function Certifications() {
  const { t, lang } = usePortfolio();
  const heading = t.sections.certifications;
  const [filter, setFilter] = useState("all");
  const [activeIndex, setActiveIndex] = useState(-1);

  const totals = useMemo(
    () =>
      certificationGroups.reduce((acc, group) => {
        acc[group.id] = group.images.length;
        return acc;
      }, {}),
    []
  );

  const items = useMemo(() => {
    const list =
      filter === "all"
        ? allCertifications
        : allCertifications.filter((item) => item.group === filter);
    return list.map((item) => ({ ...item, total: totals[item.group] }));
  }, [filter, totals]);

  const close = useCallback(() => setActiveIndex(-1), []);
  const prev = useCallback(() => {
    setActiveIndex((current) => (current - 1 + items.length) % items.length);
  }, [items.length]);
  const next = useCallback(() => {
    setActiveIndex((current) => (current + 1) % items.length);
  }, [items.length]);

  useEffect(() => {
    setActiveIndex(-1);
  }, [filter]);

  return (
    <section className="section certifications" id="certifications">
      <div className="container">
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          lead={heading.lead}
        />

        <div className="cert__toolbar">
          <div
            className="cert__filters"
            role="group"
            aria-label={t.certifications.filterLabel}
          >
            {filterKeys.map((key) => (
              <button
                type="button"
                key={key}
                className={`cert__filter ${filter === key ? "is-active" : ""}`}
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {t.certifications.groups[key]}
              </button>
            ))}
          </div>

          <p className="cert__hint">
            <Icon name="sparkles" size={14} />
            {t.certifications.hint}
          </p>
        </div>

        <div className="cert__grid">
          {items.map((item, index) => (
            <Reveal
              key={item.id}
              delay={Math.min(index, 6) * 45}
              className="cert__cell"
            >
              <button
                type="button"
                className="cert"
                onClick={() => setActiveIndex(index)}
                aria-label={`${item.label[lang]} ${item.index} — ${t.certifications.preview}`}
              >
                <span className="cert__media">
                  <img src={item.src} alt="" loading="lazy" />
                  <span className="cert__zoom" aria-hidden="true">
                    <Icon name="search" size={15} />
                  </span>
                </span>
                <span className="cert__body">
                  <span className="cert__label">{item.label[lang]}</span>
                  <span className="cert__meta">
                    {item.index} {t.certifications.of} {item.total}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="cert__total">
          <strong>{String(items.length).padStart(2, "0")}</strong>
          {t.certifications.count}
        </p>
      </div>

      {activeIndex >= 0 ? (
        <Lightbox
          items={items}
          index={activeIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      ) : null}
    </section>
  );
}
