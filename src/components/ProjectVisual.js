import React from "react";
import "./ProjectVisual.css";

export function WeddinovaVisual({ alt }) {
  return (
    <div className="visual visual--wed" role="img" aria-label={alt}>
      <div className="visual__bar">
        <span className="visual__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <em className="visual__url">weddinova.com</em>
      </div>

      <div className="visual__page">
        <div className="visual__nav">
          <strong>Weddinova</strong>
          <div className="visual__nav-links" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="visual__nav-cta" aria-hidden="true" />
        </div>

        <div className="visual__hero">
          <div className="visual__hero-copy">
            <span className="visual__kicker">Mariage · Événementiel</span>
            <span className="visual__line visual__line--lg" />
            <span className="visual__line visual__line--md" />
            <span className="visual__line visual__line--sm" />
            <span className="visual__cta" />
          </div>
          <div className="visual__hero-media" aria-hidden="true">
            <span className="visual__arch" />
            <span className="visual__ring" />
          </div>
        </div>

        <div className="visual__search" aria-hidden="true">
          <span className="visual__search-dot" />
          <span className="visual__line visual__line--sm" />
          <span className="visual__search-btn" />
        </div>

        <div className="visual__grid" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div className="visual__card" key={item}>
              <span className={`visual__thumb visual__thumb--${item}`} />
              <span className="visual__line visual__line--md" />
              <span className="visual__line visual__line--xs" />
              <span className="visual__stars">★★★★★</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function InvestVisual({ alt }) {
  return (
    <div className="visual visual--invest" role="img" aria-label={alt}>
      <div className="visual__bar">
        <span className="visual__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <em className="visual__url">app.invest-plus.io</em>
      </div>

      <div className="visual__dash">
        <aside className="visual__side" aria-hidden="true">
          <span className="visual__logo">IP</span>
          {[0, 1, 2, 3, 4].map((item) => (
            <span
              className={`visual__side-item ${item === 0 ? "is-active" : ""}`}
              key={item}
            />
          ))}
          <span className="visual__side-foot" />
        </aside>

        <div className="visual__main">
          <div className="visual__dash-head">
            <span className="visual__line visual__line--md" />
            <span className="visual__avatar" aria-hidden="true" />
          </div>

          <div className="visual__stats" aria-hidden="true">
            {[0, 1, 2].map((item) => (
              <div className="visual__stat" key={item}>
                <span className="visual__line visual__line--xs" />
                <strong>{["128 400 €", "+12,4 %", "34"][item]}</strong>
              </div>
            ))}
          </div>

          <div className="visual__chart">
            <svg viewBox="0 0 240 90" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="invest-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.34" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                d="M0 72 L30 60 L60 66 L90 42 L120 50 L150 27 L180 35 L210 15 L240 22 V90 H0 Z"
                fill="url(#invest-fill)"
              />
              <path
                d="M0 72 L30 60 L60 66 L90 42 L120 50 L150 27 L180 35 L210 15 L240 22"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="visual__rows" aria-hidden="true">
            {[0, 1, 2].map((item) => (
              <div className="visual__row" key={item}>
                <span className="visual__row-dot" />
                <span className="visual__line visual__line--md" />
                <span className="visual__line visual__line--xs" />
                <span className="visual__badge" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CarelineVisual({ alt }) {
  return (
    <div className="visual visual--careline" role="img" aria-label={alt}>
      <div className="visual__bar">
        <span className="visual__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <em className="visual__url">careline.app</em>
      </div>

      <div className="visual__page">
        <div className="visual__nav">
          <strong>Careline</strong>
          <div className="visual__nav-links" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="visual__nav-cta" aria-hidden="true" />
        </div>

        <div className="visual__video">
          <div className="visual__video-main">
            <span className="visual__video-head" />
            <span className="visual__video-shoulders" />
          </div>
          <div className="visual__video-side">
            <span className="visual__video-thumb">
              <i />
            </span>
            <span className="visual__video-ctrl" />
            <span className="visual__video-ctrl visual__video-ctrl--end" />
          </div>
        </div>

        <div className="visual__call" aria-hidden="true">
          <span className="visual__call-dot" />
          <span className="visual__line visual__line--md" />
          <span className="visual__call-btn" />
          <span className="visual__call-btn visual__call-btn--end" />
        </div>

        <div className="visual__map" aria-hidden="true">
          <span className="visual__map-pin" />
          <span className="visual__map-pin visual__map-pin--alt" />
          <span className="visual__line visual__line--sm" />
        </div>
      </div>
    </div>
  );
}

export function VulaVisual({ alt }) {
  return (
    <div className="visual visual--vula" role="img" aria-label={alt}>
      <div className="visual__bar">
        <span className="visual__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <em className="visual__url">lightning.force.com</em>
      </div>

      <div className="visual__sheet">
        <span className="visual__sheet-cloud" aria-hidden="true" />
        <div className="visual__nav">
          <strong>Vula</strong>
          <div className="visual__nav-links" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="visual__nav-cta" aria-hidden="true" />
        </div>

        <div className="visual__steps" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <span
              className={`visual__step ${item === 0 ? "is-active" : ""}`}
              key={item}
            >
              <i />
            </span>
          ))}
        </div>

        <div className="visual__form" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div className="visual__field" key={item}>
              <span className="visual__line visual__line--xs" />
              <span className="visual__line visual__line--md" />
            </div>
          ))}
        </div>

        <div className="visual__result" aria-hidden="true">
          <span className="visual__result-dot" />
          <span className="visual__line visual__line--md" />
          <span className="visual__result-badge" />
        </div>
      </div>
    </div>
  );
}

export function FennecVisual({ alt }) {
  return (
    <div className="visual visual--fennec" role="img" aria-label={alt}>
      <div className="visual__bar">
        <span className="visual__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <em className="visual__url">fennecrestoration.com</em>
      </div>

      <div className="visual__site">
        <div className="visual__nav">
          <strong className="visual__brand">Fennec</strong>
          <div className="visual__nav-links" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="visual__nav-cta" aria-hidden="true" />
        </div>

        <div className="visual__banner">
          <div className="visual__banner-copy">
            <span className="visual__kicker">Rénovation · Restauration</span>
            <span className="visual__line visual__line--lg" />
            <span className="visual__line visual__line--md" />
            <span className="visual__cta" />
          </div>
          <span className="visual__banner-media" aria-hidden="true">
            <i />
            <i />
          </span>
        </div>

        <div className="visual__services" aria-hidden="true">
          {[0, 1, 2].map((item) => (
            <div className="visual__service" key={item}>
              <span className="visual__service-icon" />
              <span className="visual__line visual__line--md" />
              <span className="visual__line visual__line--xs" />
            </div>
          ))}
        </div>

        <div className="visual__booking" aria-hidden="true">
          <span className="visual__booking-head" />
          <div className="visual__slots">
            {[0, 1, 2, 3, 4, 5, 6].map((item) => (
              <span
                className={`visual__slot ${item === 3 ? "is-active" : ""}`}
                key={item}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AuctionsVisual({ alt }) {
  return (
    <div className="visual visual--auctions" role="img" aria-label={alt}>
      <div className="visual__bar">
        <span className="visual__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <em className="visual__url">localhost:8000</em>
      </div>

      <div className="visual__page">
        <div className="visual__nav">
          <strong className="visual__brand">Auctions</strong>
          <div className="visual__nav-links" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="visual__nav-cta" aria-hidden="true" />
        </div>

        <div className="visual__filter" aria-hidden="true">
          <span className="visual__select" />
          <span className="visual__filter-btn" />
        </div>

        <div className="visual__grid visual__grid--4" aria-hidden="true">
          {[0, 1, 2, 3].map((item) => (
            <div className="visual__card" key={item}>
              <span className={`visual__thumb visual__thumb--${item}`} />
              <span className="visual__line visual__line--md" />
              <span className="visual__line visual__line--xs" />
              <span className="visual__price" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectVisual({ variant, alt }) {
  if (variant === "investplus") return <InvestVisual alt={alt} />;
  if (variant === "careline") return <CarelineVisual alt={alt} />;
  if (variant === "auctions") return <AuctionsVisual alt={alt} />;
  if (variant === "vula") return <VulaVisual alt={alt} />;
  if (variant === "fennec") return <FennecVisual alt={alt} />;
  return <WeddinovaVisual alt={alt} />;
}
