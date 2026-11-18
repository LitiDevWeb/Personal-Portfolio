import React from "react";
import Reveal from "./Reveal";
import "./SectionHeading.css";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  id,
}) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      <p className="section-heading__eyebrow">
        <span className="section-heading__line" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-heading__title" id={id}>
        {title}
      </h2>
      {lead ? <p className="section-heading__lead">{lead}</p> : null}
    </Reveal>
  );
}
