// Contact address shown on every page.
const CONTACT_EMAIL = "ahmettek6@gmail.com";

const LANGS = [["en", "English"], ["tr", "T\u00fcrk\u00e7e"], ["de", "Deutsch"], ["es", "Espa\u00f1ol"], ["es-419", "Espa\u00f1ol (Latinoam\u00e9rica)"], ["fr", "Fran\u00e7ais"], ["it", "Italiano"], ["pt-BR", "Portugu\u00eas (Brasil)"], ["pt-PT", "Portugu\u00eas"], ["nl", "Nederlands"], ["sv", "Svenska"], ["da", "Dansk"], ["nb", "Norsk"], ["fi", "Suomi"], ["pl", "Polski"], ["cs", "\u010ce\u0161tina"], ["sk", "Sloven\u010dina"], ["hu", "Magyar"], ["ro", "Rom\u00e2n\u0103"], ["hr", "Hrvatski"], ["el", "\u0395\u03bb\u03bb\u03b7\u03bd\u03b9\u03ba\u03ac"], ["ru", "\u0420\u0443\u0441\u0441\u043a\u0438\u0439"], ["uk", "\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430"], ["ca", "Catal\u00e0"], ["ja", "\u65e5\u672c\u8a9e"], ["ko", "\ud55c\uad6d\uc5b4"], ["zh-Hans", "\u7b80\u4f53\u4e2d\u6587"], ["zh-Hant", "\u7e41\u9ad4\u4e2d\u6587"], ["id", "Indonesia"], ["ms", "Melayu"], ["vi", "Ti\u1ebfng Vi\u1ec7t"], ["th", "\u0e44\u0e17\u0e22"], ["hi", "\u0939\u093f\u0928\u094d\u0926\u0940"], ["ar-SA", "\u0627\u0644\u0639\u0631\u0628\u064a\u0629"], ["he", "\u05e2\u05d1\u05e8\u05d9\u05ea"]];

function pickLanguage(pages) {
  const asked = new URLSearchParams(location.search).get("lang");
  const alias = { no: "nb", nn: "nb", ar: "ar-SA", iw: "he", in: "id", zh: "zh-Hans", pt: "pt-BR" };
  const keys = Object.keys(pages);
  for (const tag of [asked, ...(asked ? [] : navigator.languages || [navigator.language])]) {
    if (!tag) continue;
    const t = tag.toLowerCase(), base = t.split("-")[0];
    const tries = [t];
    if (base === "zh" && /hant|tw|hk|mo/.test(t)) tries.push("zh-hant");
    if (base === "es" && t !== "es" && t !== "es-es") tries.push("es-419");
    tries.push(base, (alias[base] || "").toLowerCase());
    for (const x of tries) { const k = keys.find((p) => p.toLowerCase() === x); if (k) return k; }
  }
  return "en";
}

function renderPage(pages) {
  const lang = pickLanguage(pages);
  const page = pages[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = ["ar-SA", "he"].includes(lang) ? "rtl" : "ltr";
  const email = `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`;
  const linkify = (t) => t.replace(/https:\/\/[^\s<]+/g, (u) => `<a href="${u}">${u}</a>`);
  document.getElementById("title").textContent = page.title;
  document.getElementById("date").textContent = page.date;
  document.getElementById("content").innerHTML = page.s
    .map(([h, p]) => `<section><h2>${h}</h2><p>${linkify(p).replace("{EMAIL}", email).replace('href="privacy.html"', `href="privacy.html?lang=${lang}"`)}</p></section>`)
    .join("");
  const nav = document.getElementById("langs");
  if (nav) {
    nav.innerHTML = LANGS
      .filter(([code]) => pages[code])
      .map(([code, name]) => code === lang
        ? `<strong>${name}</strong>`
        : `<a href="?lang=${code}" onclick="event.preventDefault();history.replaceState(null,'','?lang=${code}');renderPage(P)">${name}</a>`)
      .join(" · ");
  }
}
