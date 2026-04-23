const toggle = document.querySelector("#nav-toggle");
const nav = document.querySelector("#site-nav");
const links = document.querySelectorAll(".site-nav a");
const yearTarget = document.querySelector("#year");

if (yearTarget) {
  yearTarget.textContent = String(new Date().getFullYear());
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
    const expanded = nav.classList.contains("is-open");
    toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
  });
}

links.forEach((link) => {
  link.addEventListener("click", () => {
    links.forEach((item) => item.classList.remove("is-current"));
    link.classList.add("is-current");

    if (nav && toggle && window.matchMedia("(max-width: 1023px)").matches) {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
});
