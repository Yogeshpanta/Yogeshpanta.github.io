document.documentElement.classList.remove("no-js");

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Nav border on scroll
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

// Highlight the nav link for the section in view
const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${e.target.id}`));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

// Project filters
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.toggle("is-active", b === btn));
    const f = btn.dataset.filter;
    projects.forEach((p) => {
      const show = f === "all" || p.dataset.tags.split(" ").includes(f);
      p.classList.toggle("hidden", !show);
      if (show) p.classList.add("in");
    });
  })
);

// Typing effect in hero
const typed = document.getElementById("typed");
const phrases = [
  "agentic AI systems",
  "MCP servers & tools",
  "RAG pipelines",
  "AI video tooling",
  "production ML services",
];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (typed && !reduceMotion) {
  let i = 0, j = phrases[0].length, deleting = true;
  const tick = () => {
    const word = phrases[i];
    j += deleting ? -1 : 1;
    typed.textContent = word.slice(0, j);
    let delay = deleting ? 40 : 80;
    if (!deleting && j === word.length) { deleting = true; delay = 1800; }
    else if (deleting && j === 0) { deleting = false; i = (i + 1) % phrases.length; delay = 300; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
}
