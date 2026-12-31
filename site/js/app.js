// site/js/app.js
import { CONFIG } from "./config.js";

const $$ = (s) => document.querySelectorAll(s);
const items = [...$$("[data-ur]")].map((el) => ({ el, en: el.textContent, ur: el.dataset.ur }));
const button = document.getElementById("lang");

function setLang(lang) {
  const urdu = lang === "ur";
  document.documentElement.lang = lang;
  document.documentElement.dir = urdu ? "rtl" : "ltr";
  items.forEach((i) => (i.el.textContent = urdu ? i.ur : i.en));
  button.textContent = urdu ? "English" : "اردو";
  const msg = urdu
    ? "السلام علیکم، مجھے اپنے کاروبار کے لیے ایپ چاہیے۔"
    : "Hi Ayaan, I want an app for my business.";
  $$(".js-wa").forEach((a) => (a.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`));
  try { localStorage.setItem("lang", lang); } catch {}
}

let saved = "en";
try { saved = localStorage.getItem("lang") || "en"; } catch {}
setLang(saved);
button.addEventListener("click", () => setLang(document.documentElement.lang === "ur" ? "en" : "ur"));

if (CONFIG.minnieLink) $$(".js-minnie").forEach((a) => { a.href = CONFIG.minnieLink; a.hidden = false; });

// fade sections in while scrolling
if ("IntersectionObserver" in window) {
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); }
  }), { threshold: 0.08 });
  $$("main section:not(.hero)").forEach((s) => { s.classList.add("reveal"); seen.observe(s); });
}

if (CONFIG.email) $$(".js-mail").forEach((a) => { a.href = `mailto:${CONFIG.email}`; a.hidden = false; });
if (CONFIG.photo) document.getElementById("photo").innerHTML = `<img src="${CONFIG.photo}" alt="Ayaan">`;
if (CONFIG.video) {
  const box = document.getElementById("video");
  box.querySelector("video").src = CONFIG.video;
  box.hidden = false;
}

// show the floating WhatsApp button only after the top section
const float = document.querySelector(".btn.float");
const hero = document.querySelector(".hero");
if (float && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => (float.hidden = e.isIntersecting), { threshold: 0.15 }).observe(hero);
}

// tap a picture to enlarge it; tap it again to zoom; tap outside to close
const viewer = document.createElement("dialog");
viewer.className = "viewer";
viewer.innerHTML = '<img alt="">';
document.body.append(viewer);
const big = viewer.firstElementChild;

$$(".phone img").forEach((img) => img.addEventListener("click", () => {
  big.src = img.src;
  big.alt = img.alt;
  viewer.classList.remove("zoom");
  viewer.showModal();
  document.documentElement.style.overflow = "hidden";
}));

viewer.addEventListener("click", (e) => {
  if (e.target !== big) return viewer.close();
  viewer.classList.toggle("zoom");
  viewer.scrollLeft = (viewer.scrollWidth - viewer.clientWidth) / 2;
});
viewer.addEventListener("close", () => (document.documentElement.style.overflow = ""));s