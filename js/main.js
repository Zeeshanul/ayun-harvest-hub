const number = CONTACT.whatsapp.replace(/\D/g, "");

function setLink(id, href, text) {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = text;
  a.target = "_blank";
  a.rel = "noopener";
  document.getElementById(id).replaceChildren(a);
}

// WhatsApp buttons lead to the contact section until a number is set
if (number) {
  document.querySelectorAll("[data-wa]").forEach((a) => {
    const text = `Hello Ayun Harvest Hub, I would like to ask about ${a.dataset.wa}.\nQuantity: \nCountry: `;
    a.href = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.getElementById("wa-main").hidden = false;
  setLink("c-whatsapp", `https://wa.me/${number}`, CONTACT.whatsapp);
}
if (CONTACT.facebook) setLink("c-facebook", CONTACT.facebook, "Visit our page");
if (CONTACT.instagram) setLink("c-instagram", CONTACT.instagram, "See our photos");

// Draft notice: stays while contact details or photos are missing
document.getElementById("draft").hidden =
  Boolean(number && CONTACT.facebook && CONTACT.instagram) && !document.querySelector(".tag");

// Mobile menu
const menu = document.querySelector(".menu");
const nav = document.getElementById("nav");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => toggleMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) toggleMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) { toggleMenu(false); menu.focus(); }
});

// Hide the floating button while another button or the contact section is on screen
const float = document.querySelector(".float");
const visible = new Set();
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((e) => visible[e.isIntersecting ? "add" : "delete"](e.target));
  float.classList.toggle("away", visible.size > 0);
});
document.querySelectorAll(".btn:not(.float)").forEach((b) => watcher.observe(b));
watcher.observe(document.getElementById("contact"));
