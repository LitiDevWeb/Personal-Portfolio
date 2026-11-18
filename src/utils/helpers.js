// Sélectionne la bonne variante linguistique d'un contenu.
export function pick(value, lang) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value[lang] !== undefined ? value[lang] : value.fr;
  }
  return value;
}

// Copie un texte dans le presse-papiers avec un repli pour les contextes
// non sécurisés où l'API Clipboard n'est pas disponible.
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (error) {
    /* on tente le repli ci-dessous */
  }

  try {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(field);
    return copied;
  } catch (error) {
    return false;
  }
}
