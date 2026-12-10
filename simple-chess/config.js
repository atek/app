// Contact address shown on every page. Replace before publishing.
const CONTACT_EMAIL = "ahmettek6@gmail.com";

// Same codes as the app's AppLanguage raw values (the app links to page.html#<code>).
const LANGS = [
  ["en", "English"], ["tr", "Türkçe"], ["de", "Deutsch"], ["fr", "Français"],
  ["es", "Español (España)"], ["es-419", "Español (Latinoamérica)"], ["it", "Italiano"],
  ["pt-BR", "Português (Brasil)"], ["pt-PT", "Português (Portugal)"], ["nl", "Nederlands"],
  ["pl", "Polski"], ["sv", "Svenska"], ["nb", "Norsk"], ["da", "Dansk"], ["fi", "Suomi"],
  ["cs", "Čeština"], ["sk", "Slovenčina"], ["hu", "Magyar"], ["ro", "Română"],
  ["hr", "Hrvatski"], ["sl", "Slovenščina"], ["el", "Ελληνικά"], ["uk", "Українська"],
  ["ru", "Русский"], ["ca", "Català"], ["ar", "العربية"], ["he", "עברית"], ["hi", "हिन्दी"],
  ["bn", "বাংলা"], ["mr", "मराठी"], ["gu", "ગુજરાતી"], ["pa", "ਪੰਜਾਬੀ"], ["ta", "தமிழ்"],
  ["te", "తెలుగు"], ["kn", "ಕನ್ನಡ"], ["ml", "മലയാളം"], ["or", "ଓଡ଼ିଆ"], ["ur", "اردو"],
  ["id", "Bahasa Indonesia"], ["ms", "Bahasa Melayu"], ["th", "ไทย"], ["vi", "Tiếng Việt"],
  ["ja", "日本語"], ["ko", "한국어"],
];
const RTL = ["ar", "he", "ur"];

// Maps a browser or app language tag to a page language, like the app's AppLanguage(identifier:).
function matchLanguage(tag, pages) {
  if (!tag) return null;
  if (pages[tag]) return tag;
  const [base, region] = tag.replace("_", "-").split("-");
  if (base === "pt") return ["PT", "AO", "MZ"].includes((region || "").toUpperCase()) ? "pt-PT" : "pt-BR";
  if (base === "es") return !region || region.toUpperCase() === "ES" ? "es" : "es-419";
  if (base === "no" || base === "nn") return "nb";
  return pages[base] ? base : null;
}

function pickLanguage(pages) {
  const hash = matchLanguage(decodeURIComponent(location.hash.slice(1)), pages);
  if (hash) return hash;
  for (const pref of navigator.languages || [navigator.language || "en"]) {
    const lang = matchLanguage(pref, pages);
    if (lang) return lang;
  }
  return "en";
}

function renderPage(pages) {
  const lang = pickLanguage(pages);
  const page = pages[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  document.title = page.title + " · " + document.title.split(" · ").pop();
  document.getElementById("title").textContent = page.title;
  document.getElementById("date").textContent = page.date;
  const email = `<a href="mailto:${CONTACT_EMAIL}" dir="ltr">${CONTACT_EMAIL}</a>`;
  const linkify = (t) => t.replace(/https:\/\/[^\s<]+/g, (u) => `<a href="${u}" dir="ltr">${u}</a>`);
  document.getElementById("content").innerHTML = page.s
    .map(([h, p]) => `<section><h2>${h}</h2><p>${linkify(p).replace("{EMAIL}", email)}</p></section>`)
    .join("");
  const options = LANGS
    .map(([code, name]) => `<option value="${code}"${code === lang ? " selected" : ""}>${name}</option>`)
    .join("");
  const nav = document.getElementById("langs");
  nav.innerHTML = `<span aria-hidden="true">🌐</span><select aria-label="Language">${options}</select>`;
  nav.querySelector("select").addEventListener("change", (e) => { location.hash = e.target.value; });
}

window.addEventListener("hashchange", () => location.reload());
