// WhatsApp links with a ready message, and the Arabic / English switch.
const WA = "971555850949";
function setWhatsApp(en) {
  document.querySelectorAll("[data-wa]").forEach((a) => {
    const msg = (en && a.dataset.waEn) || a.dataset.wa;
    a.href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
    a.target = "_blank"; a.rel = "noopener";
  });
}
setWhatsApp(false);

const html = document.documentElement;
const btn = document.querySelector(".lang");
function setLang(lang) {
  const en = lang === "en";
  html.lang = en ? "en" : "ar";
  html.dir = en ? "ltr" : "rtl";
  document.querySelectorAll("[data-en]").forEach((el) => {
    if (el.dataset.ar === undefined) el.dataset.ar = el.innerHTML;
    el.innerHTML = en ? el.dataset.en : el.dataset.ar;
  });
  setWhatsApp(en);
  if (btn) btn.textContent = en ? "عربي" : "EN";
  try { localStorage.setItem("lang", lang); } catch (e) {}
}
if (btn) btn.addEventListener("click", () => setLang(html.lang === "en" ? "ar" : "en"));
try { if (localStorage.getItem("lang") === "en") setLang("en"); } catch (e) {}
document.querySelectorAll(".year").forEach((y) => (y.textContent = new Date().getFullYear()));
