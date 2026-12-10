document.getElementById("year").textContent = new Date().getFullYear();

const addProject = document.querySelector(".add-project");

addProject.addEventListener("click", () => {
  addProject.querySelector("strong").textContent = "Portfolio slot ready";
});

// Navbar: shine on click, then smoothly scroll to the section on this page.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
