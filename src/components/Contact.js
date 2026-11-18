import React, { useEffect, useRef, useState } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { usePortfolio } from "../context/PortfolioContext";
import { profile } from "../data/portfolio";
import { copyText } from "../utils/helpers";
import "./Contact.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const emptyValues = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { t, lang } = usePortfolio();
  const heading = t.sections.contact;
  const copy = t.contact;

  const [values, setValues] = useState(emptyValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [mailto, setMailto] = useState("");
  const [copied, setCopied] = useState(false);

  const formRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const validate = (data) => {
    const next = {};
    if (!data.name.trim()) next.name = copy.errors.name;
    if (!EMAIL_RE.test(data.email.trim())) next.email = copy.errors.email;
    if (!data.subject.trim()) next.subject = copy.errors.subject;
    if (data.message.trim().length < 20) next.message = copy.errors.message;
    return next;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      const field = formRef.current
        ? formRef.current.querySelector(`[name="${firstError}"]`)
        : null;
      if (field) field.focus();
      return;
    }

    const body = `${values.message}\n\n— ${values.name} (${values.email})`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(
      values.subject
    )}&body=${encodeURIComponent(body)}`;

    setMailto(href);
    setStatus("sent");
    window.location.href = href;
  };

  const resetForm = () => {
    setValues(emptyValues);
    setErrors({});
    setStatus("idle");
    setMailto("");
  };

  const handleCopy = async () => {
    const ok = await copyText(profile.email);
    if (!ok) return;
    setCopied(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2200);
  };

  const fields = [
    {
      name: "name",
      type: "text",
      label: copy.name,
      placeholder: copy.namePlaceholder,
      autoComplete: "name",
    },
    {
      name: "email",
      type: "email",
      label: copy.email,
      placeholder: copy.emailPlaceholder,
      autoComplete: "email",
    },
  ];

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <SectionHeading
          eyebrow={heading.eyebrow}
          title={heading.title}
          lead={heading.lead}
        />

        <div className="contact__grid">
          <Reveal className="contact__aside">
            <div className="contact__card card">
              <h3 className="contact__card-title">{copy.direct}</h3>

              <ul className="contact__list">
                <li>
                  <span className="contact__icon">
                    <Icon name="mail" size={17} />
                  </span>
                  <div className="contact__item">
                    <span className="contact__label">{copy.email}</span>
                    <a href={`mailto:${profile.email}`}>{profile.email}</a>
                  </div>
                  <button
                    type="button"
                    className="contact__copy"
                    onClick={handleCopy}
                    aria-label={t.actions.copyEmail}
                    title={t.actions.copyEmail}
                  >
                    <Icon name={copied ? "check" : "copy"} size={15} />
                  </button>
                  <span className="sr-only" role="status" aria-live="polite">
                    {copied ? t.actions.copied : ""}
                  </span>
                </li>

                <li>
                  <span className="contact__icon">
                    <Icon name="phone" size={17} />
                  </span>
                  <div className="contact__item">
                    <span className="contact__label">{t.actions.call}</span>
                    <a href={profile.phoneHref}>{profile.phone}</a>
                  </div>
                </li>

                <li>
                  <span className="contact__icon">
                    <Icon name="mapPin" size={17} />
                  </span>
                  <div className="contact__item">
                    <span className="contact__label">
                      {t.about.facts.location}
                    </span>
                    <span>{profile.location[lang]}</span>
                  </div>
                </li>
              </ul>

              <div className="contact__socials">
                <span className="contact__socials-label">{copy.socials}</span>
                <div className="contact__socials-row">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <Icon name="github" size={17} />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Icon name="linkedin" size={17} />
                  </a>
                  <a href={`mailto:${profile.email}`} aria-label={t.actions.email}>
                    <Icon name="mail" size={17} />
                  </a>
                </div>
              </div>

              <div className="contact__availability">
                <span className="contact__pulse" aria-hidden="true" />
                <div>
                  <strong>{copy.availabilityTitle}</strong>
                  <p>{copy.availabilityText}</p>
                </div>
              </div>

              <p className="contact__response">
                <Icon name="calendar" size={14} />
                {copy.response}
              </p>
            </div>
          </Reveal>

          <Reveal delay={90} className="contact__form-card card">
            {status === "sent" ? (
              <div className="contact__success" role="status">
                <span className="contact__success-icon">
                  <Icon name="check" size={22} />
                </span>
                <h3>{copy.successTitle}</h3>
                <p>{copy.successText}</p>
                <a className="btn btn--primary" href={mailto}>
                  {copy.openMail}
                  <Icon name="arrowUpRight" size={15} />
                </a>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={resetForm}
                >
                  {t.actions.reset}
                </button>
              </div>
            ) : (
              <form
                className="cf"
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
              >
                <h3 className="cf__title">{copy.formTitle}</h3>

                <div className="cf__row">
                  {fields.map((field) => (
                    <div className="cf__field" key={field.name}>
                      <label htmlFor={`cf-${field.name}`}>{field.label}</label>
                      <input
                        id={`cf-${field.name}`}
                        name={field.name}
                        type={field.type}
                        autoComplete={field.autoComplete}
                        placeholder={field.placeholder}
                        value={values[field.name]}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors[field.name])}
                        aria-describedby={
                          errors[field.name]
                            ? `cf-${field.name}-error`
                            : undefined
                        }
                      />
                      {errors[field.name] ? (
                        <p className="cf__error" id={`cf-${field.name}-error`}>
                          {errors[field.name]}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div className="cf__field">
                  <label htmlFor="cf-subject">{copy.subject}</label>
                  <input
                    id="cf-subject"
                    name="subject"
                    type="text"
                    placeholder={copy.subjectPlaceholder}
                    value={values.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={
                      errors.subject ? "cf-subject-error" : undefined
                    }
                  />
                  {errors.subject ? (
                    <p className="cf__error" id="cf-subject-error">
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div className="cf__field">
                  <label htmlFor="cf-message">{copy.message}</label>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={5}
                    placeholder={copy.messagePlaceholder}
                    value={values.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "cf-message-error" : undefined
                    }
                  />
                  {errors.message ? (
                    <p className="cf__error" id="cf-message-error">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button className="btn btn--primary cf__submit" type="submit">
                  <Icon name="send" size={15} />
                  {t.actions.send}
                </button>

                <p className="cf__note">
                  <Icon name="lock" size={13} />
                  {copy.formNote}
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

