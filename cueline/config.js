// Contact address shown on every page. Replace before publishing.
const CONTACT_EMAIL = "ahmettek6@gmail.com";

const LANGS = [["en", "English"]];

function pickLanguage(pages) {
  return pages.en ? "en" : Object.keys(pages)[0];
}

function renderPage(pages) {
  const lang = pickLanguage(pages);
  const page = pages[lang];
  document.documentElement.lang = lang;
  const email = `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`;
  const linkify = (t) => t.replace(/https:\/\/[^\s<]+/g, (u) => `<a href="${u}">${u}</a>`);
  document.getElementById("title").textContent = page.title;
  document.getElementById("date").textContent = page.date;
  document.getElementById("content").innerHTML = page.s
    .map(([h, p]) => `<section><h2>${h}</h2><p>${linkify(p).replace("{EMAIL}", email)}</p></section>`)
    .join("");
  const nav = document.getElementById("langs");
  if (nav) nav.innerHTML = LANGS.map(([code, name]) => `<a href="#${code}">${name}</a>`).join("");
}
