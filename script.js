const revealItems = document.querySelectorAll(".reveal");
const sparkleLayer = document.querySelector(".sparkle-layer");
const copyButton = document.querySelector(".copy-link");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function createToast(message) {
  const oldToast = document.querySelector(".toast");
  if (oldToast) oldToast.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.append(toast);

  requestAnimationFrame(() => toast.classList.add("is-visible"));

  window.setTimeout(() => {
    toast.classList.remove("is-visible");
    window.setTimeout(() => toast.remove(), 240);
  }, 2100);
}

copyButton?.addEventListener("click", async () => {
  const value = copyButton.dataset.copy || "";
  const label = copyButton.querySelector(".copy-text");

  try {
    await navigator.clipboard.writeText(value);
    if (label) label.textContent = "e-mail copiado";
    createToast("Contato copiado");
  } catch {
    createToast(value);
  }

  window.setTimeout(() => {
    if (label) label.textContent = "copiar e-mail";
  }, 2200);
});

document.querySelectorAll(".bio-link").forEach((link) => {
  link.addEventListener("pointermove", (event) => {
    if (prefersReducedMotion.matches) return;

    const rect = link.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    link.style.setProperty("--tilt-y", `${x * 5}deg`);
    link.style.setProperty("--tilt-x", `${y * -5}deg`);
  });

  link.addEventListener("pointerleave", () => {
    link.style.setProperty("--tilt-y", "0deg");
    link.style.setProperty("--tilt-x", "0deg");
  });
});

function spawnSparkle() {
  if (prefersReducedMotion.matches || !sparkleLayer) return;

  const sparkle = document.createElement("span");
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  const size = 4 + Math.random() * 8;

  sparkle.className = "sparkle";
  sparkle.style.left = `${x}px`;
  sparkle.style.top = `${y}px`;
  sparkle.style.width = `${size}px`;
  sparkle.style.height = `${size}px`;
  sparkle.style.setProperty("--duration", `${3 + Math.random() * 3}s`);

  sparkleLayer.append(sparkle);
  window.setTimeout(() => sparkle.remove(), 6200);
}

if (!prefersReducedMotion.matches) {
  window.setInterval(spawnSparkle, 520);
}
