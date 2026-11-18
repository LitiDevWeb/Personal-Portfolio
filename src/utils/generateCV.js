import { jsPDF } from "jspdf";
import {
  profile,
  experiences,
  skillGroups,
  education,
  languages,
  projects,
} from "../data/portfolio";
import { pick } from "./helpers";

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 16;
// Le corps de page laisse de la place au pied de page.
const HEADER_TOP = 21;
const BOTTOM = PAGE_H - 25;
const CONTENT_W = PAGE_W - MARGIN * 2;

// Photo d'identité, en haut à droite de la première page.
const PHOTO_W = 24;
const PHOTO_H = 30;
const PHOTO_GAP = 7;
const PHOTO_FILES = ["photo.jpg", "photo.jpeg", "photo.png"];

const INK = [11, 21, 38];
const MUTED = [91, 107, 134];
const PRIMARY = [6, 108, 212];
const LINE = [214, 222, 235];

// Les polices standard de jsPDF utilisent l'encodage WinAnsi : on remplace
// les rares glyphes absents pour éviter les caractères manquants.
function clean(value) {
  return String(value)
    .replace(/→/g, "->")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/\u00a0/g, " ");
}

const labels = {
  fr: {
    profile: "Profil",
    experience: "Expérience professionnelle",
    skills: "Compétences techniques",
    projects: "Projets",
    education: "Formation",
    languages: "Langues",
    page: "Page",
    of: "sur",
  },
  en: {
    profile: "Profile",
    experience: "Professional experience",
    skills: "Technical skills",
    projects: "Projects",
    education: "Education",
    languages: "Languages",
    page: "Page",
    of: "of",
  },
};

function toDataUrl(blob) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () =>
      resolve(typeof reader.result === "string" ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(blob);
  });
}

// La photo est optionnelle : si le fichier n'est pas présent dans `public/`,
// le CV est généré sans photo plutôt que de bloquer le téléchargement.
async function loadPhoto() {
  if (typeof fetch !== "function" || typeof FileReader !== "function") {
    return null;
  }
  const base = process.env.PUBLIC_URL || "";
  for (const file of PHOTO_FILES) {
    try {
      const response = await fetch(`${base}/${file}`);
      if (!response.ok) continue;
      const blob = await response.blob();
      if (!blob.type.startsWith("image/")) continue;
      const dataUrl = await toDataUrl(blob);
      if (dataUrl) return dataUrl;
    } catch (error) {
      /* on tente le format suivant */
    }
  }
  return null;
}

export async function generateCV(lang = "fr") {
  const photo = await loadPhoto();
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const L = labels[lang] || labels.fr;
  let y = HEADER_TOP;

  const newPage = () => {
    doc.addPage();
    y = HEADER_TOP;
  };

  // Réserve de la place du prochain bloc. Le drapeau `reserved` évite qu'un
  // même appel (un paragraphe, une liste) ne déclenche plusieurs sauts de
  // page d'affilée, ce qui laisserait des pages presque vides.
  let reserved = false;
  const reserve = (space) => {
    if (reserved) return;
    if (y + space > BOTTOM) newPage();
    reserved = true;
  };

  const release = () => {
    reserved = false;
  };

  const setFont = (size, style = "normal", color = INK) => {
    doc.setFont("helvetica", style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
  };

  const paragraph = (text, size, color, width = CONTENT_W, lh = 1.5) => {
    setFont(size, "normal", color);
    const lines = doc.splitTextToSize(clean(text), width);
    const step = (size * lh) / 2.8346;
    lines.forEach((line) => {
      reserve(step);
      doc.text(line, MARGIN, y);
      y += step;
    });
    release();
  };

  const sectionTitle = (title, keepWith = 0) => {
    // `keepWith` réserve la place du premier bloc de la section : un titre ne
    // reste jamais seul en bas de page.
    reserve(13.6 + keepWith);
    y += 5;
    setFont(9, "bold", PRIMARY);
    doc.setCharSpace(0.7);
    doc.text(clean(title).toUpperCase(), MARGIN, y);
    doc.setCharSpace(0);
    y += 2.6;
    doc.setDrawColor(LINE[0], LINE[1], LINE[2]);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, y, PAGE_W - MARGIN, y);
    y += 5;
    release();
  };

  const bullet = (text, size = 9) => {
    setFont(size, "normal", MUTED);
    const lines = doc.splitTextToSize(clean(text), CONTENT_W - 5.5);
    const step = (size * 1.4) / 2.8346;
    lines.forEach((line, index) => {
      reserve(step);
      if (index === 0) {
        doc.setFillColor(PRIMARY[0], PRIMARY[1], PRIMARY[2]);
        doc.circle(MARGIN + 1.2, y - 1.05, 0.6, "F");
      }
      doc.text(line, MARGIN + 4.8, y);
      y += step;
    });
    release();
    y += 0.8;
  };

  /* ------------------------------ En-tête ----------------------------- */
  // La photo est mesurée avant le texte : elle occupe la gauche de l'en-tête
  // et le bloc nom / poste / coordonnées se place à sa droite.
  let photoBox = null;
  if (photo) {
    try {
      const props = doc.getImageProperties(photo);
      const ratio = props.width / props.height;
      let w = PHOTO_W;
      let h = w / ratio;
      if (h > PHOTO_H) {
        h = PHOTO_H;
        w = h * ratio;
      }
      photoBox = { x: MARGIN, y: HEADER_TOP - 4, w, h };
    } catch (error) {
      /* photo illisible : on garde un CV sans photo */
      photoBox = null;
    }
  }

  // Colonne de texte : décalée à droite de la photo quand elle est présente.
  const textX = photoBox ? photoBox.x + photoBox.w + PHOTO_GAP : MARGIN;
  const headerW = photoBox ? CONTENT_W - photoBox.w - PHOTO_GAP : CONTENT_W;

  setFont(25, "bold", INK);
  doc.text(clean(profile.name), textX, y + 6);
  y += 11.5;

  setFont(11.5, "normal", PRIMARY);
  doc.text(clean(pick(profile.role, lang)), textX, y);
  y += 6.8;

  setFont(8.6, "normal", MUTED);
  const contactParts = [
    profile.email,
    profile.phone,
    pick(profile.location, lang),
    profile.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    profile.github.replace(/^https?:\/\/(www\.)?/, ""),
  ];
  // Avec une photo, la colonne de texte est plus étroite : on répartit les
  // coordonnées sur deux lignes équilibrées (coordonnées / réseaux) au lieu de
  // laisser un lien seul sur la seconde ligne. Si une ligne ne tient pas, on
  // retombe sur un découpage automatique.
  let contactLines = doc.splitTextToSize(
    clean(contactParts.join("   |   ")),
    headerW
  );
  if (photoBox) {
    const balanced = [
      contactParts.slice(0, 3).join("   |   "),
      contactParts.slice(3).join("   |   "),
    ].map(clean);
    if (balanced.every((line) => doc.getTextWidth(line) <= headerW)) {
      contactLines = balanced;
    }
  }
  contactLines.forEach((line, index) => {
    doc.text(clean(line), textX, y + index * 4);
  });
  y += 4 * (contactLines.length - 1) + 3.6;

  if (photoBox) {
    doc.addImage(
      photo,
      photo.startsWith("data:image/png") ? "PNG" : "JPEG",
      photoBox.x,
      photoBox.y,
      photoBox.w,
      photoBox.h
    );
    doc.setDrawColor(LINE[0], LINE[1], LINE[2]);
    doc.setLineWidth(0.3);
    doc.rect(photoBox.x, photoBox.y, photoBox.w, photoBox.h);
    // Le filet de séparation passe sous la photo, jamais dessus.
    y = Math.max(y, photoBox.y + photoBox.h + 5);
  }

  doc.setDrawColor(PRIMARY[0], PRIMARY[1], PRIMARY[2]);
  doc.setLineWidth(0.8);
  doc.line(textX, y, textX + 28, y);
  y += 2.5;

  /* ------------------------------- Profil ----------------------------- */
  sectionTitle(L.profile);
  paragraph(pick(profile.summary, lang), 9.2, MUTED);

  /* ---------------------------- Expériences --------------------------- */
  sectionTitle(L.experience, 34);
  experiences.forEach((job) => {
    reserve(30);
    setFont(10.8, "bold", INK);
    doc.text(clean(pick(job.role, lang)), MARGIN, y);

    setFont(8.8, "normal", MUTED);
    doc.text(clean(pick(job.period, lang)), PAGE_W - MARGIN, y, {
      align: "right",
    });
    y += 5;
    release();

    // Quand le projet porte le nom de l'entreprise, on évite le doublon.
    const company =
      job.project && job.project !== job.company
        ? `${job.company} — ${job.project}`
        : job.company;
    setFont(9.4, "normal", PRIMARY);
    doc.text(clean(company), MARGIN, y);
    y += 4.8;

    paragraph(pick(job.summary, lang), 9, MUTED);
    y += 1.8;

    pick(job.achievements, lang).forEach((item) => bullet(item));
    y += 2.2;
  });

  /* ---------------------------- Compétences --------------------------- */
  // Deux colonnes : intitulé à gauche, technologies à droite. Le bloc reste
  // compact et laisse respirer le reste du CV.
  sectionTitle(L.skills, 26);
  const SKILL_LABEL_W = 40;
  skillGroups.forEach((group) => {
    const items = group.items.map((item) => item.name).join(" · ");
    setFont(9, "bold", INK);
    const titleLines = doc.splitTextToSize(
      clean(pick(group.title, lang)),
      SKILL_LABEL_W - 4
    );
    setFont(8.8, "normal", MUTED);
    const itemLines = doc.splitTextToSize(
      clean(items),
      CONTENT_W - SKILL_LABEL_W
    );
    const rows = Math.max(titleLines.length, itemLines.length);
    const step = 4;
    reserve(rows * step + 1.8);

    setFont(9, "bold", INK);
    titleLines.forEach((line, index) => {
      doc.text(line, MARGIN, y + index * step);
    });
    setFont(8.8, "normal", MUTED);
    itemLines.forEach((line, index) => {
      doc.text(line, MARGIN + SKILL_LABEL_W, y + index * step);
    });

    y += rows * step + 1.8;
    release();
  });

  // Sur le CV, les projets issus d'une expérience reprennent la période
  // exacte de la mission (mois de début et de fin inclus).
  const projectMeta = (project) => {
    const job = experiences.find(
      (item) => item.company === project.name || item.project === project.name
    );
    return job ? pick(job.period, lang) : project.year || "";
  };

  /* ------------------------------- Projets ---------------------------- */
  // La section garde son titre avec le premier projet : pas de titre orphelin.
  sectionTitle(L.projects, 40);
  projects
    .filter((project) => project.featured)
    .forEach((project) => {
      reserve(26);
      setFont(10, "bold", INK);
      doc.text(clean(project.name), MARGIN, y);
      const meta = projectMeta(project) || pick(project.context, lang) || "";
      if (meta) {
        setFont(8.8, "normal", MUTED);
        doc.text(clean(meta), PAGE_W - MARGIN, y, { align: "right" });
      }
      y += 4.8;
      release();
      paragraph(pick(project.description, lang), 9, MUTED);
      y += 1.4;
      if (project.stack.length) {
        setFont(8.8, "normal", PRIMARY);
        const stack = doc.splitTextToSize(
          clean(project.stack.join(" · ")),
          CONTENT_W
        );
        stack.forEach((line) => {
          reserve(4.4);
          doc.text(line, MARGIN, y);
          y += 4;
        });
        release();
      }
      y += 3.4;
    });

  /* ------------------------------ Formation --------------------------- */
  sectionTitle(L.education, 20);
  education.forEach((item) => {
    reserve(18);
    setFont(9.8, "bold", INK);
    doc.text(clean(pick(item.degree, lang)), MARGIN, y);
    setFont(8.8, "normal", MUTED);
    doc.text(clean(item.level), PAGE_W - MARGIN, y, { align: "right" });
    y += 4.8;
    release();
    paragraph(
      `${pick(item.field, lang)} — ${pick(item.description, lang)}`,
      9,
      MUTED
    );
    y += 2.4;
  });

  /* ------------------------------- Langues ---------------------------- */
  sectionTitle(L.languages, 8);
  setFont(9.2, "normal", MUTED);
  const languageLine = doc.splitTextToSize(
    clean(
      languages
        .map((item) => `${pick(item.name, lang)} (${pick(item.label, lang)})`)
        .join("   ·   ")
    ),
    CONTENT_W
  );
  languageLine.forEach((line, index) => {
    doc.text(line, MARGIN, y + index * 4.4);
  });

  /* --------------------------- Pieds de page -------------------------- */
  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    doc.setPage(page);
    setFont(7.8, "normal", MUTED);
    doc.text(
      clean(`${profile.name} — ${pick(profile.role, lang)}`),
      MARGIN,
      PAGE_H - 10
    );
    doc.text(
      `${L.page} ${page} ${L.of} ${pages}`,
      PAGE_W - MARGIN,
      PAGE_H - 10,
      { align: "right" }
    );
  }

  const suffix = lang === "fr" ? "FR" : "EN";
  doc.save(`CV-Litissia-Hadjout-${suffix}.pdf`);
}
