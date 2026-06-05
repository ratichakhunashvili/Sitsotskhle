// Particle system
const container = document.getElementById("particles");
if (container) {
  const N = 22;
  for (let i = 0; i < N; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = 2 + Math.random() * 3;
    const x = Math.random() * 100;
    const delay = Math.random() * 18;
    const dur = 12 + Math.random() * 16;
    const drift = (Math.random() - 0.5) * 120;
    p.style.cssText = `
    width:${size}px;height:${size}px;
    left:${x}%;bottom:-10px;
    --drift:${drift}px;
    animation-duration:${dur}s;
    animation-delay:-${delay}s;
    opacity:${0.2 + Math.random() * 0.4};
  `;
    container.appendChild(p);
  }
}

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 },
);
reveals.forEach((el) => observer.observe(el));

// Nav scroll
const nav = document.getElementById("nav");
if (nav) {
  window.addEventListener("scroll", () => {
    nav.style.background =
      window.scrollY > 60
        ? "rgba(245, 240, 230, 0.95)"
        : "rgba(245, 240, 230, 0.85)";
  });
}

// Vote functionality
function castVote(btn) {
  if (!btn.classList.contains("voted")) {
    document.querySelectorAll(".vote-button.voted").forEach((b) => {
      b.classList.remove("voted");
      b.textContent = "Cast Vote";
    });
    btn.classList.add("voted");
    btn.textContent = "✓ Your Vote";
  }
}

// Animated stat counters
const statNums = document.querySelectorAll(
  ".stat-num, .impact-value, .member-stat-value, .trans-percentage",
);
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.animated) {
        e.target.animated = true;
        e.target.style.animation = "counterUp 0.6s ease forwards";
        statObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.5 },
);
statNums.forEach((n) => statObserver.observe(n));

// Mission CTA handlers
document.querySelectorAll(".mission-cta").forEach((btn) => {
  btn.addEventListener("click", function () {
    alert(
      "🌲 Thanks for your interest! Our team will contact you at your registered email with expedition details.",
    );
  });
});
