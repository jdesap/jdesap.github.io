const root = document.documentElement;
const supportedThemes = new Set(["light", "dark", "dracula", "gruvbox", "nord"]);

try {
  const savedTheme = localStorage.getItem("theme");
  if (supportedThemes.has(savedTheme)) root.dataset.theme = savedTheme;
} catch {
  // The page still supports switching themes when storage is unavailable.
}

window.addEventListener("DOMContentLoaded", () => {
  const themes = document.getElementById("themes");
  const figure = document.getElementById("plot");
  const canvas = document.getElementById("curve");
  const phase = document.getElementById("phase");
  const context = canvas.getContext("2d");
  let frame;
  let drag;

  for (const choice of themes.querySelectorAll('input[name="theme"]')) {
    choice.checked = choice.value === root.dataset.theme;
  }
  themes.hidden = false;

  themes.addEventListener("change", (event) => {
    const theme = event.target.value;
    if (!supportedThemes.has(theme)) return;

    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // The selected theme remains applied for this visit.
    }
    if (context) scheduleDraw();
  });

  if (!context) return;
  figure.hidden = false;

  function draw() {
    frame = undefined;
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;

    const density = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width * density);
    const pixelHeight = Math.round(height * density);
    if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
    if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    context.setTransform(pixelWidth / width, 0, 0, pixelHeight / height, 0, 0);
    context.clearRect(0, 0, width, height);

    const colors = getComputedStyle(root);
    const startColor = colors.getPropertyValue("--trace-start").trim();
    const endColor = colors.getPropertyValue("--trace-end").trim();
    const lineWidth = Math.max(1.5, width * 0.005);
    const radius = Math.min(width, height) * 0.315;
    const angle = -Math.PI / 10;
    const cosine = Math.cos(angle);
    const sine = Math.sin(angle);
    const phaseRadians = Number(phase.value) * Math.PI / 180;
    const curve = new Path2D();
    let startX;
    let startY;

    for (let step = 0; step < 960; step += 1) {
      const t = step * 2 * Math.PI / 960;
      const x = radius * Math.sin(3 * t + phaseRadians);
      const y = radius * Math.sin(4 * t);
      const rotatedX = width / 2 + x * cosine - y * sine;
      const rotatedY = height / 2 + x * sine + y * cosine;

      if (step === 0) {
        startX = rotatedX;
        startY = rotatedY;
        curve.moveTo(rotatedX, rotatedY);
      } else {
        curve.lineTo(rotatedX, rotatedY);
      }
    }
    curve.closePath();

    const trace = context.createLinearGradient(0, height, width, 0);
    trace.addColorStop(0.13, startColor);
    trace.addColorStop(0.87, endColor);
    context.lineJoin = "round";
    context.strokeStyle = colors.getPropertyValue("--trace-glow").trim();
    context.lineWidth = lineWidth * 4;
    context.stroke(curve);
    context.strokeStyle = trace;
    context.lineWidth = lineWidth;
    context.stroke(curve);

    context.beginPath();
    context.arc(startX, startY, lineWidth * 2.4, 0, Math.PI * 2);
    context.fillStyle = endColor;
    context.fill();
  }

  function scheduleDraw() {
    if (frame === undefined) frame = requestAnimationFrame(draw);
  }

  function updatePhase() {
    phase.setAttribute("aria-valuetext", `${phase.value} gradi`);
    scheduleDraw();
  }

  phase.addEventListener("input", updatePhase);
  new ResizeObserver(scheduleDraw).observe(canvas);
  window.addEventListener("resize", scheduleDraw);

  canvas.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, phase: Number(phase.value) };
    canvas.setPointerCapture(event.pointerId);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (drag?.id !== event.pointerId) return;
    const change = Math.round((event.clientX - drag.x) * 360 / canvas.clientWidth);
    phase.value = ((drag.phase + change) % 360 + 360) % 360;
    updatePhase();
  });

  canvas.addEventListener("lostpointercapture", (event) => {
    if (drag?.id === event.pointerId) drag = undefined;
  });

  updatePhase();
});
