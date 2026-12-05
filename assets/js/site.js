const root = document.documentElement;
const themes = [
  { key: "light", name: "Carta" },
  { key: "dark", name: "Indaco" },
  { key: "dracula", name: "Dracula" },
  { key: "gruvbox", name: "Gruvbox" },
  { key: "nord", name: "Nord" },
];

try {
  const savedTheme = localStorage.getItem("theme");
  if (themes.some(({ key }) => key === savedTheme)) root.dataset.theme = savedTheme;
} catch {
  // The page still supports switching themes when storage is unavailable.
}

window.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("site-menu");

  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) || event.target.closest(".site-links a")) menu.open = false;
  });

  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    menu.open = false;
    menu.querySelector("summary").focus();
  });

  const control = document.getElementById("theme-control");
  const slider = document.getElementById("theme-slider");
  const track = document.getElementById("theme-track");
  const currentTheme = document.getElementById("current-theme");
  const lastStop = themes.length - 1;

  function showTheme(index) {
    const { key, name } = themes[index];
    root.dataset.theme = key;
    slider.setAttribute("aria-valuetext", name);
    currentTheme.textContent = name;
    track.style.setProperty("--position", index / lastStop);
  }

  themes.forEach(({ key }, index) => {
    const stop = document.createElement("span");
    stop.className = "theme-stop";
    stop.dataset.theme = key;
    stop.style.setProperty("--position", index / lastStop);
    track.append(stop);
  });

  slider.max = String(lastStop);
  slider.value = String(themes.findIndex(({ key }) => key === root.dataset.theme));
  showTheme(slider.valueAsNumber);
  control.hidden = false;

  slider.addEventListener("input", () => {
    showTheme(slider.valueAsNumber);
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {
      // The selected theme remains applied for this visit.
    }
  });

  const stage = document.getElementById("stage");
  const poster = document.getElementById("poster");
  if (!stage || !poster) return;

  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  let scrollFrame;

  function updateScroll() {
    if (scrollFrame !== undefined) return;

    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = undefined;
      const distance = Math.max(1, stage.clientHeight - poster.offsetHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / distance));
      poster.style.setProperty("--scroll", progress.toFixed(3));
      poster.toggleAttribute("data-shifted", progress > 0.005);
    });
  }

  stage.setAttribute("data-motion", "");
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll);
  motion.addEventListener("change", updateScroll);
  updateScroll();
});
