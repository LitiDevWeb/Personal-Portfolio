import metaA from "../assets/certifications/Meta/a.png";
import metaB from "../assets/certifications/Meta/b.png";
import metaC from "../assets/certifications/Meta/c.png";
import metaD from "../assets/certifications/Meta/d.png";
import metaE from "../assets/certifications/Meta/e.png";
import metaF from "../assets/certifications/Meta/f.png";
import googleG from "../assets/certifications/Google/g.png";
import googleH from "../assets/certifications/Google/h.png";
import googleI from "../assets/certifications/Google/i.png";
import googleJ from "../assets/certifications/Google/j.png";
import googleK from "../assets/certifications/Google/k.png";
import googleL from "../assets/certifications/Google/l.png";
import eduM from "../assets/certifications/Education/m.jpg";
import eduN from "../assets/certifications/Education/m.png";
import eduO from "../assets/certifications/Education/n.png";
import eduP from "../assets/certifications/Education/o.jpg";
import eduQ from "../assets/certifications/Education/p.png";
import eduR from "../assets/certifications/Education/q.png";
import eduS from "../assets/certifications/Education/r.png";

export const certificationGroups = [
  {
    id: "meta",
    label: { fr: "Meta", en: "Meta" },
    images: [metaA, metaB, metaC, metaD, metaE, metaF],
  },
  {
    id: "google",
    label: { fr: "Google", en: "Google" },
    images: [googleG, googleH, googleI, googleJ, googleK, googleL],
  },
  {
    id: "education",
    label: { fr: "Diplômes", en: "Degrees" },
    images: [eduS, eduO, eduQ,  eduR, eduN,eduM, eduP],
  },
];

export const allCertifications = certificationGroups.flatMap((group) =>
  group.images.map((src, index) => ({
    id: `${group.id}-${index + 1}`,
    src,
    group: group.id,
    label: group.label,
    index: index + 1,
  }))
);
