// Contact address shown on every page. Replace before publishing.
const CONTACT_EMAIL = "ahmettek6@gmail.com";
const EULA = "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/";
const REFUND = "https://reportaproblem.apple.com";

// All page text lives here: I18N[code] = { name, nav: [privacy, support, terms, language], p, s, t }
// where p/s/t (privacy/support/terms) = [title, subtitle, [[heading, text], ...]].
// {EMAIL}, {EULA} and {REFUND} are replaced; https:// URLs become links.
const I18N = {};
function L(code, name, d) { I18N[code] = Object.assign({ name }, d); }
const RTL = ["ar", "he"];
const PAGES = { p: "privacy.html", s: "support.html", t: "terms.html" };
const ALIASES = { iw: "he", in: "id", no: "nb", nn: "nb", zh: "zh-Hans" };

function matchLang(tag) {
  if (!tag) return null;
  const exact = Object.keys(I18N).find((k) => k.toLowerCase() === tag.toLowerCase());
  if (exact) return exact;
  const base = tag.split(/[-_]/)[0].toLowerCase();
  if (base === "zh") return /hant|tw|hk|mo/i.test(tag) ? "zh-Hant" : "zh-Hans";
  if (I18N[base]) return base;
  return ALIASES[base] || null;
}

function pickLanguage() {
  const fromHash = matchLang(decodeURIComponent(location.hash.slice(1)));
  if (fromHash) return fromHash;
  try { const saved = localStorage.getItem("lang"); if (I18N[saved]) return saved; } catch (e) {}
  for (const pref of navigator.languages || [navigator.language]) {
    const m = matchLang(pref);
    if (m) return m;
  }
  return "en";
}

function renderPage(key) {
  const lang = pickLanguage();
  try { localStorage.setItem("lang", lang); } catch (e) {}
  const d = I18N[lang];
  const [title, subtitle, sections] = d[key];
  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.includes(lang) ? "rtl" : "ltr";
  document.title = title + " · Hangwell";
  document.getElementById("title").textContent = title;
  document.getElementById("date").textContent = subtitle;
  const email = `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`;
  const fill = (t) => t.replace("{EULA}", EULA).replace("{REFUND}", REFUND)
    .replace(/https:\/\/[^\s<]*[^\s<.,;)。，]/g, (u) => `<a href="${u}" dir="ltr">${u}</a>`)
    .replace("{EMAIL}", email);
  document.getElementById("content").innerHTML = sections
    .map(([h, p]) => `<section><h2>${h}</h2><p>${fill(p)}</p></section>`).join("");
  const options = Object.entries(I18N)
    .map(([code, l]) => `<option value="${code}"${code === lang ? " selected" : ""}>${l.name}</option>`).join("");
  document.getElementById("langs").innerHTML =
    `<label>🌐 <span class="sr">${d.nav[3]}</span><select aria-label="${d.nav[3]}">${options}</select></label>`;
  document.querySelector("#langs select").onchange = (e) => { location.hash = e.target.value; };
  document.getElementById("links").innerHTML = Object.entries(PAGES)
    .map(([k, file], i) => k === key ? `<strong>${d.nav[i]}</strong>` : `<a href="${file}#${lang}">${d.nav[i]}</a>`)
    .join(" · ");
}

function startPage(key) {
  window.addEventListener("hashchange", () => renderPage(key));
  renderPage(key);
}

L("en", "English", {
  nav: ["Privacy", "Support", "Terms", "Language"],
  p: ["Privacy Policy", "Effective November 28, 2026", [
    ["Summary", "Hangwell has no ads, no accounts and no tracking. The camera picture used for AR never leaves your iPhone. The only data that leaves the device is what is needed to handle purchases (see Purchases)."],
    ["Camera and AR", "Hangwell uses the camera only while you preview a print on your wall. The AR session runs on your iPhone with Apple's ARKit; the camera image is not recorded, stored or uploaded. If you take a picture of your wall, it is saved to your photo library only when you choose to, with add-only access."],
    ["On your device", "Your favorites, unlocked prints, credits and settings are stored only inside the app on your iPhone. Print files you export are created on your device and shared with the system share sheet."],
    ["Purchases", "Credits, Unlimited and Lifetime are In-App Purchases handled by Apple; we never see your payment details. To check and restore purchases we use RevenueCat (https://www.revenuecat.com/privacy). The app sends RevenueCat a random anonymous ID created by the app, your purchases in the app, the app version and your device's country and language. This is not linked to your name or Apple ID and is not used for advertising or tracking."],
    ["Third parties", "Apart from RevenueCat for purchases, there is no third-party advertising, analytics, social media or other code in the app. The artworks are bundled with the app, so browsing makes no internet connections."],
    ["Your rights", "We hold no name, email or contact details. The anonymous purchase record can be deleted on request: write to {EMAIL}. Deleting the app deletes your favorites and settings; purchases stay with your Apple ID so they can be restored."],
    ["Changes", "If this policy changes, we will update this page and the date above."],
    ["Contact", "Questions about privacy: {EMAIL}"]]],
  s: ["Support", "Hangwell: Wall Art Prints", [
    ["How do I see a print on my wall?", "Open a print and tap “See on my wall”. Move your iPhone slowly across the wall until it is found, then tap to hang the print. Drag it to move it. If the wall is plain and hard to find, use “Floor line”: tap the two ends of the line where the wall meets the floor."],
    ["Is the size real?", "Yes. The print is shown at its real size in centimeters or inches, with the frame and mat you choose. The guide band shows the usual gallery height for the centre of a print (145–152 cm)."],
    ["How do I get the print file?", "Unlock a print with a credit, Unlimited or Lifetime. It then appears in your Library, where you can export a print-ready file in the paper ratio you need and send it to any print shop."],
    ["Where can I print it?", "Open Settings > Where to print for tips on print shops, paper and frame sizes."],
    ["Restore my purchases", "Open Settings or the purchase screen and tap “Restore purchases”. Unlimited and Lifetime work on every device with the same Apple Account."],
    ["Cancel Unlimited", "Unlimited renews every year until you cancel it in Settings > your name > Subscriptions on your iPhone, at least 24 hours before the renewal date."],
    ["Contact", "Write to {EMAIL} and we will reply."]]],
  t: ["Terms of Use", "Effective November 28, 2026", [
    ["License", "Hangwell is licensed to you under Apple's Standard Licensed Application End User License Agreement (EULA): {EULA} — these terms only add a few points about Hangwell."],
    ["Purchases", "Browsing and previewing prints is free. Credits are one-time purchases that unlock one print each and do not expire. Lifetime is a one-time purchase that unlocks every print. Unlimited is an auto-renewing yearly subscription that unlocks every print while it is active."],
    ["Subscription terms", "Payment is charged to your Apple Account when you confirm the purchase. Unlimited renews automatically at the same price unless it is cancelled at least 24 hours before the end of the current period. You can manage and cancel it in your Apple Account settings."],
    ["Payments and refunds", "All payments are processed by Apple. Refunds are handled by Apple under its policies; you can request one at {REFUND}"],
    ["Artworks", "Many prints are public-domain works from museum open-access collections (CC0); the source is shown on each print. The other designs are made by Hangwell. Files you unlock are for your own personal use, such as printing and framing them for your home or as a gift. You may not resell Hangwell's own designs as files or prints."],
    ["Warranty", "The app is provided “as is”, to the extent permitted by law, as described in the Apple EULA. AR sizes depend on your device's sensors; please measure before drilling. We may update the app and these terms; the date above shows the latest version."],
    ["Contact", "{EMAIL}"]]],
});

L("de", "Deutsch", {
  nav: ["Datenschutz", "Hilfe", "Nutzungsbedingungen", "Sprache"],
  p: ["Datenschutzerklärung", "Gültig ab 28. November 2026", [
    ["Kurz gesagt", "Hangwell hat keine Werbung, keine Konten und kein Tracking. Das Kamerabild für AR verlässt dein iPhone nie. Nur was für Käufe nötig ist, verlässt das Gerät (siehe Käufe)."],
    ["Kamera und AR", "Hangwell nutzt die Kamera nur, während du ein Bild an deiner Wand ansiehst. AR läuft mit Apples ARKit auf deinem iPhone; das Kamerabild wird nicht aufgenommen, gespeichert oder hochgeladen. Ein Foto deiner Wand wird nur dann in deiner Fotomediathek gespeichert, wenn du es willst, mit reinem Hinzufügen-Zugriff."],
    ["Auf deinem Gerät", "Favoriten, freigeschaltete Bilder, Credits und Einstellungen liegen nur in der App auf deinem iPhone. Exportierte Druckdateien entstehen auf deinem Gerät und werden über das Teilen-Menü weitergegeben."],
    ["Käufe", "Credits, Unlimited und Lebenslang sind In-App-Käufe über Apple; deine Zahlungsdaten sehen wir nie. Zum Prüfen und Wiederherstellen von Käufen nutzen wir RevenueCat (https://www.revenuecat.com/privacy). Die App sendet RevenueCat eine zufällige anonyme ID, deine Käufe in der App, die App-Version sowie Land und Sprache des Geräts. Das ist nicht mit deinem Namen oder deiner Apple-ID verknüpft und wird nicht für Werbung oder Tracking genutzt."],
    ["Dritte", "Außer RevenueCat für Käufe enthält die App keinen Code für Werbung, Analyse, soziale Netzwerke oder Ähnliches. Die Bilder sind in der App enthalten, Stöbern baut keine Internetverbindung auf."],
    ["Deine Rechte", "Wir speichern keinen Namen, keine E-Mail und keine Kontaktdaten. Den anonymen Kaufdatensatz löschen wir auf Anfrage: {EMAIL}. Wenn du die App löschst, sind Favoriten und Einstellungen weg; Käufe bleiben bei deiner Apple-ID und lassen sich wiederherstellen."],
    ["Änderungen", "Ändert sich diese Erklärung, aktualisieren wir diese Seite und das Datum oben."],
    ["Kontakt", "Fragen zum Datenschutz: {EMAIL}"]]],
  s: ["Hilfe", "Hangwell: Wall Art Prints", [
    ["Wie sehe ich ein Bild an meiner Wand?", "Öffne ein Bild und tippe auf „An meiner Wand“. Bewege das iPhone langsam über die Wand, bis sie erkannt wird, und tippe, um das Bild aufzuhängen. Ziehen verschiebt es. Ist die Wand glatt und schwer zu erkennen, nutze „Bodenlinie“: tippe auf die beiden Enden der Linie zwischen Wand und Boden."],
    ["Ist die Größe echt?", "Ja. Das Bild erscheint in echter Größe in Zentimetern oder Zoll, mit Rahmen und Passepartout deiner Wahl. Der Hilfsstreifen zeigt die übliche Galeriehöhe für die Bildmitte (145–152 cm)."],
    ["Wie bekomme ich die Druckdatei?", "Schalte ein Bild mit einem Credit, Unlimited oder Lebenslang frei. Es erscheint dann in deiner Bibliothek; dort exportierst du eine druckfertige Datei im passenden Papierformat für jede Druckerei."],
    ["Wo kann ich drucken?", "Unter Einstellungen > Wo drucken findest du Tipps zu Druckereien, Papier und Rahmengrößen."],
    ["Käufe wiederherstellen", "Öffne die Einstellungen oder den Kaufbildschirm und tippe auf „Käufe wiederherstellen“. Unlimited und Lebenslang gelten auf allen Geräten mit demselben Apple Account."],
    ["Unlimited kündigen", "Unlimited verlängert sich jährlich, bis du es unter Einstellungen > dein Name > Abonnements kündigst, spätestens 24 Stunden vor der Verlängerung."],
    ["Kontakt", "Schreib an {EMAIL}, wir antworten."]]],
  t: ["Nutzungsbedingungen", "Gültig ab 28. November 2026", [
    ["Lizenz", "Hangwell wird dir unter Apples Standard-Lizenzvertrag für Endnutzer (EULA) lizenziert: {EULA} — diese Bedingungen ergänzen nur einige Punkte zu Hangwell."],
    ["Käufe", "Stöbern und die Vorschau sind kostenlos. Credits sind Einmalkäufe, die je ein Bild freischalten und nicht verfallen. Lebenslang ist ein Einmalkauf, der alle Bilder freischaltet. Unlimited ist ein sich automatisch verlängerndes Jahresabo, das alle Bilder freischaltet, solange es aktiv ist."],
    ["Abo-Bedingungen", "Die Zahlung wird bei Bestätigung deinem Apple Account belastet. Unlimited verlängert sich automatisch zum selben Preis, wenn es nicht spätestens 24 Stunden vor Ende des Zeitraums gekündigt wird. Verwalten und kündigen kannst du es in den Einstellungen deines Apple Accounts."],
    ["Zahlung und Erstattung", "Alle Zahlungen wickelt Apple ab. Erstattungen regelt Apple nach seinen Richtlinien; anfragen kannst du sie unter {REFUND}"],
    ["Kunstwerke", "Viele Bilder sind gemeinfreie Werke aus Open-Access-Sammlungen von Museen (CC0); die Quelle steht bei jedem Bild. Die übrigen Designs stammen von Hangwell. Freigeschaltete Dateien sind für deinen persönlichen Gebrauch, etwa zum Drucken und Rahmen für dein Zuhause oder als Geschenk. Hangwells eigene Designs dürfen nicht als Datei oder Druck weiterverkauft werden."],
    ["Gewährleistung", "Die App wird im gesetzlich zulässigen Rahmen „wie besehen“ bereitgestellt, wie in der Apple-EULA beschrieben. AR-Größen hängen von den Sensoren deines Geräts ab; bitte vor dem Bohren nachmessen. Wir können App und Bedingungen aktualisieren; das Datum oben zeigt die aktuelle Fassung."],
    ["Kontakt", "{EMAIL}"]]],
});

L("tr", "Türkçe", {
  nav: ["Gizlilik", "Destek", "Kullanım Koşulları", "Dil"],
  p: ["Gizlilik Politikası", "Yürürlük: 28 Kasım 2026", [
    ["Özet", "Hangwell'de reklam, hesap ve takip yoktur. AR için kullanılan kamera görüntüsü iPhone'undan hiç çıkmaz. Cihazdan yalnızca satın alımlar için gereken bilgiler çıkar (bkz. Satın alımlar)."],
    ["Kamera ve AR", "Hangwell kamerayı yalnızca bir baskıyı duvarında önizlerken kullanır. AR, Apple'ın ARKit'i ile iPhone'unda çalışır; kamera görüntüsü kaydedilmez, saklanmaz ve yüklenmez. Duvarının fotoğrafını çekersen, yalnızca sen istediğinde ve sadece ekleme izniyle fotoğraf arşivine kaydedilir."],
    ["Cihazında", "Favorilerin, açtığın baskılar, kredilerin ve ayarların yalnızca iPhone'undaki uygulamada saklanır. Dışa aktardığın baskı dosyaları cihazında oluşturulur ve sistem paylaşım menüsüyle paylaşılır."],
    ["Satın alımlar", "Krediler, Unlimited ve Ömür Boyu, Apple üzerinden yapılan uygulama içi satın alımlardır; ödeme bilgilerini hiç görmeyiz. Satın alımları doğrulamak ve geri yüklemek için RevenueCat kullanırız (https://www.revenuecat.com/privacy). Uygulama RevenueCat'e, uygulamanın oluşturduğu rastgele anonim bir kimlik, uygulamadaki satın alımların, uygulama sürümü ve cihazının ülke ve dil bilgisini gönderir. Bunlar adınla veya Apple kimliğinle ilişkilendirilmez, reklam ya da takip için kullanılmaz."],
    ["Üçüncü taraflar", "Satın alımlar için RevenueCat dışında uygulamada reklam, analiz, sosyal medya veya başka bir üçüncü taraf kodu yoktur. Eserler uygulamayla birlikte gelir, gezinirken internet bağlantısı kurulmaz."],
    ["Hakların", "Adını, e-postanı veya iletişim bilgilerini tutmayız. Anonim satın alma kaydı istek üzerine silinir: {EMAIL} adresine yaz. Uygulamayı silmek favorilerini ve ayarlarını siler; satın alımlar Apple kimliğinde kalır ve geri yüklenebilir."],
    ["Değişiklikler", "Bu politika değişirse bu sayfayı ve yukarıdaki tarihi güncelleriz."],
    ["İletişim", "Gizlilikle ilgili sorular: {EMAIL}"]]],
  s: ["Destek", "Hangwell: Wall Art Prints", [
    ["Bir baskıyı duvarımda nasıl görürüm?", "Bir baskıyı aç ve “Duvarımda gör”e dokun. iPhone'unu duvar üzerinde yavaşça gezdir, duvar bulununca dokunarak baskıyı as. Sürükleyerek taşıyabilirsin. Duvar düz ve bulunması zorsa “Zemin çizgisi”ni kullan: duvarla zeminin birleştiği çizginin iki ucuna dokun."],
    ["Boyut gerçek mi?", "Evet. Baskı, seçtiğin çerçeve ve paspartuyla santimetre ya da inç cinsinden gerçek boyutunda görünür. Kılavuz bant, bir baskının ortası için alışılmış galeri yüksekliğini gösterir (145–152 cm)."],
    ["Baskı dosyasını nasıl alırım?", "Bir baskıyı kredi, Unlimited ya da Ömür Boyu ile aç. Baskı Kütüphane'ne gelir; oradan istediğin kâğıt oranında baskıya hazır dosyayı dışa aktarıp herhangi bir baskı merkezine gönderebilirsin."],
    ["Nerede bastırabilirim?", "Baskı merkezleri, kâğıt ve çerçeve boyutları için Ayarlar > Nerede bastırılır bölümüne bak."],
    ["Satın alımları geri yükle", "Ayarlar'ı veya satın alma ekranını aç ve “Satın alımları geri yükle”ye dokun. Unlimited ve Ömür Boyu, aynı Apple Hesabı'na sahip tüm cihazlarda çalışır."],
    ["Unlimited'ı iptal et", "Unlimited, iPhone'unda Ayarlar > adın > Abonelikler bölümünden yenileme tarihinden en az 24 saat önce iptal edene kadar her yıl yenilenir."],
    ["İletişim", "{EMAIL} adresine yaz, yanıt verelim."]]],
  t: ["Kullanım Koşulları", "Yürürlük: 28 Kasım 2026", [
    ["Lisans", "Hangwell, Apple'ın Standart Lisanslı Uygulama Son Kullanıcı Lisans Sözleşmesi (EULA) kapsamında lisanslanır: {EULA} — bu koşullar yalnızca Hangwell'e özgü birkaç nokta ekler."],
    ["Satın alımlar", "Baskılara göz atmak ve önizlemek ücretsizdir. Krediler, her biri bir baskıyı açan ve süresi dolmayan tek seferlik satın alımlardır. Ömür Boyu, tüm baskıları açan tek seferlik bir satın alımdır. Unlimited, etkin olduğu sürece tüm baskıları açan ve otomatik yenilenen yıllık bir aboneliktir."],
    ["Abonelik koşulları", "Ödeme, satın alımı onayladığında Apple Hesabı'ndan alınır. Unlimited, mevcut dönemin bitiminden en az 24 saat önce iptal edilmezse aynı fiyatla otomatik olarak yenilenir. Aboneliği Apple Hesabı ayarlarından yönetebilir ve iptal edebilirsin."],
    ["Ödemeler ve iadeler", "Tüm ödemeleri Apple işler. İadeler Apple'ın politikalarına göre yapılır; {REFUND} adresinden talep edebilirsin."],
    ["Eserler", "Baskıların çoğu müzelerin açık erişim koleksiyonlarındaki kamu malı eserlerdir (CC0); kaynak her baskıda gösterilir. Diğer tasarımlar Hangwell'e aittir. Açtığın dosyalar, örneğin evin için ya da hediye olarak basıp çerçevelemek gibi kişisel kullanımın içindir. Hangwell'in kendi tasarımlarını dosya veya baskı olarak yeniden satamazsın."],
    ["Garanti", "Uygulama, yasaların izin verdiği ölçüde ve Apple EULA'sında belirtildiği gibi “olduğu gibi” sunulur. AR boyutları cihazının sensörlerine bağlıdır; delmeden önce lütfen ölç. Uygulamayı ve bu koşulları güncelleyebiliriz; yukarıdaki tarih son sürümü gösterir."],
    ["İletişim", "{EMAIL}"]]],
});
