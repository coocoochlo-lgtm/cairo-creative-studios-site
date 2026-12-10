document.getElementById("year").textContent = new Date().getFullYear();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- Games ----------
   Add a game by adding an entry here.
   layout: "phone" = portrait footage on the right; "pc" = wide footage on top.
   A store link with no url shows as "Coming soon". */
const GAMES = [
  {
    id: "little-capitol",
    title: "Little Capitol",
    layout: "phone",
    logo: "assets/games/little-capitol-logo.webp",
    video: "assets/little-capitol-gameplay.mp4",
    poster: "assets/little-capitol-poster.jpg",
    meta: "Cozy tycoon · Simulation",
    tagline: "Tap your little restaurant into a town-wide empire, while rivals, chance cards and Sunday's bills try to break you.",
    description:
      "A cozy low-poly clicker with a board-game twist. Start with one tiny shop and a bank loan, serve customers through the rush, and grow kiosks into two-story flagships. Rival CEOs play by the same rules, lots go up for auction, and chance cards can make or break your week. Customize your CEO, hire a crew, and ride out the seasons, the weather and the news. Just don't forget: bills come due every Sunday at midnight.",
    tags: ["Clicker", "Idle", "Tycoon", "Economy", "Cozy", "Low-poly"],
    links: [
      { store: "itch", label: "itch.io", note: "Play in browser · Windows · Linux", url: "https://cairocreative.itch.io/little-capitol" },
      { store: "play", label: "Google Play", note: "Coming soon", url: null },
    ],
  },
  {
    id: "remedy-toolkit",
    title: "The Remedy Toolkit",
    layout: "pc",
    mediaAspect: "1280 / 498",
    hint: "View project",
    getLabel: "Get the toolkit",
    logo: "assets/games/remedy-toolkit-tile.webp",
    video: "assets/games/remedy-toolkit-demo.mp4",
    poster: "assets/games/remedy-toolkit-poster.jpg",
    meta: "Unity framework · Visual scripting",
    tagline: "Build your game, not your infrastructure.",
    description:
      "A modular gameplay framework for Unity built around Schematics, a node editor where every prefab gets its own graph. Components wire themselves up through zero-allocation signals, and graphs run without reflection: about 15x faster than Unity Visual Scripting on a full physics character controller. It also has state machines that read like an event sheet, reusable function graphs, Mesh Graphs for procedural modelling with auto LOD, paintable node-built Smart Materials, Sound Cues where sound muffles around corners, and ready-made controllers, cameras, weapons, inventory and UI. Teams can edit the same scene live, and Sprocket, a voice-driven assistant that runs entirely on your machine, builds graphs for you.",
    tags: ["Unity", "C#", "Node editor", "Procedural meshes", "Spatial audio", "Local AI"],
    links: [
      { store: "github", label: "GitHub", note: "Open source · Unity 2022+", url: "https://github.com/coocoochlo-lgtm/schematics-toolkit/tree/claude/fervent-faraday-yo5lk5" },
    ],
  },
];

const STORE_ICONS = {
  // Simple drawn glyphs: a controller for itch.io, a play button for Google Play, </> for GitHub.
  itch: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.5 7h9a5 5 0 0 1 4.9 6l-.8 3.6a2.4 2.4 0 0 1-4.1 1.1L14.6 16H9.4l-1.9 1.7a2.4 2.4 0 0 1-4.1-1.1L2.6 13A5 5 0 0 1 7.5 7Zm-.5 3v1.3H5.7v1.4H7V14h1.4v-1.3h1.3v-1.4H8.4V10H7Zm8.8.2a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Zm1.9 1.9a.9.9 0 1 0 0 1.8.9.9 0 0 0 0-1.8Z"/></svg>',
  github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 3.8c0-1 1.1-1.6 2-1.1l12.4 7.6c.8.5.8 1.7 0 2.2L8 20.3c-.9.5-2-.1-2-1.1V3.8Z"/></svg>',
};

const grid = document.getElementById("game-grid");
const lightbox = document.getElementById("lightbox");
const lbVideo = lightbox.querySelector(".lightbox-video");

GAMES.forEach((game) => {
  const li = document.createElement("li");
  li.innerHTML = `
    <button class="game-tile" type="button" data-game="${game.id}" data-hint="${game.hint || "View game"}" aria-haspopup="dialog">
      <img src="${game.logo}" alt="${game.title}" loading="lazy">
      <span class="tile-press" aria-hidden="true"></span>
    </button>`;
  grid.append(li);
});

function openGame(game) {
  lightbox.className = `lightbox lightbox--${game.layout}`;
  lightbox.querySelector(".lightbox-meta").textContent = game.meta;
  lightbox.querySelector(".lightbox-title").textContent = game.title;
  lightbox.querySelector(".lightbox-tagline").textContent = game.tagline;
  lightbox.querySelector(".lightbox-description").textContent = game.description;
  lightbox.querySelector(".lightbox-get").textContent = game.getLabel || "Get the game";
  lightbox.querySelector(".lightbox-media").style.aspectRatio = game.mediaAspect || "";
  lightbox.querySelector(".lightbox-tags").innerHTML = game.tags.map((t) => `<li>${t}</li>`).join("");
  lightbox.querySelector(".store-links").innerHTML = game.links
    .map((l) => {
      const inner = `${STORE_ICONS[l.store] || ""}<span>${l.label}<small>${l.note}</small></span>`;
      return l.url
        ? `<li><a class="store-link" href="${l.url}" target="_blank" rel="noopener">${inner}</a></li>`
        : `<li><span class="store-link is-soon" aria-disabled="true">${inner}</span></li>`;
    })
    .join("");

  lbVideo.poster = game.poster || "";
  lbVideo.src = game.video;
  document.body.classList.add("has-lightbox");
  lightbox.showModal();
  lbVideo.play().catch(() => {});
}

function closeGame() {
  if (!lightbox.open || lightbox.classList.contains("is-closing")) return;
  const finish = () => {
    lightbox.classList.remove("is-closing");
    lightbox.close();
  };
  if (reduceMotion.matches) return finish();
  lightbox.classList.add("is-closing");
  lightbox.addEventListener("animationend", finish, { once: true });
}

grid.addEventListener("click", (event) => {
  const tile = event.target.closest(".game-tile");
  if (!tile) return;
  const game = GAMES.find((g) => g.id === tile.dataset.game);
  if (reduceMotion.matches) return openGame(game);

  // Gloss sweeps across the tile, then the panel opens partway through it.
  tile.classList.remove("is-glossing");
  void tile.offsetWidth;
  tile.classList.add("is-glossing");
  tile.querySelector(".tile-press").addEventListener("animationend", () => tile.classList.remove("is-glossing"), { once: true });
  setTimeout(() => openGame(game), 320);
});
lightbox.querySelector(".lightbox-close").addEventListener("click", closeGame);
// Click outside the panel (on the backdrop) closes it.
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeGame();
});
// Esc: animate out instead of snapping shut.
lightbox.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeGame();
});
lightbox.addEventListener("close", () => {
  lbVideo.pause();
  lbVideo.removeAttribute("src");
  lbVideo.load();
  document.body.classList.remove("has-lightbox");
});

/* ---------- Navbar ---------- */

// Fill the navbar and spin the logo in once the splash has scrolled away.
const header = document.querySelector(".site-header");
const hero = document.querySelector(".hero");
const splashIntro = [hero.querySelector(".hero-smoke"), hero.querySelector(".hero-logo img")];

// Replay the splash's smoke + logo intro, so the logo looks like it travels
// back down from the navbar into the splash.
function replaySplashIntro() {
  if (reduceMotion.matches) return;
  splashIntro.forEach((el) => {
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "";
  });
}

new IntersectionObserver(([entry]) => {
  const wasScrolled = header.classList.contains("is-scrolled");
  header.classList.toggle("is-scrolled", !entry.isIntersecting);
  if (entry.isIntersecting && wasScrolled) replaySplashIntro();
}, { rootMargin: `-${header.offsetHeight + 1}px 0px 0px 0px` }).observe(hero);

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
