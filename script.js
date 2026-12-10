document.getElementById("year").textContent = new Date().getFullYear();

const addProject = document.querySelector(".add-project");

addProject.addEventListener("click", () => {
  addProject.querySelector("strong").textContent = "Portfolio slot ready";
});

// Navbar: shine on click, then smoothly scroll to the section on this page.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Fill the navbar and spin the logo in once the splash has scrolled away.
const header = document.querySelector(".site-header");
const hero = document.querySelector(".hero");
new IntersectionObserver(([entry]) => {
  header.classList.toggle("is-scrolled", !entry.isIntersecting);
}, { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` }).observe(hero);

document.querySelector(".nav-logo").addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
  history.pushState(null, "", location.pathname);
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();

    // Restart the shine even on rapid repeat clicks.
    link.classList.remove("is-shining");
    void link.offsetWidth;
    link.classList.add("is-shining");

    target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", link.getAttribute("href"));
  });
  link.addEventListener("animationend", (event) => {
    if (event.animationName === "nav-shine") link.classList.remove("is-shining");
  });
});
