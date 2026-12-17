document.addEventListener("DOMContentLoaded", () => {
  initCustomCursor();
});

function initCustomCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");

  if (!dot || !ring || typeof gsap === "undefined") return;

  gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

  window.addEventListener("mousemove", (e) => {
    gsap.set(dot, { x: e.clientX, y: e.clientY });
    gsap.to(ring, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.12,
      ease: "power2.out",
    });
  });

  const hoverables = document.querySelectorAll(
    "button, a, .quirk-pill, .drift-cell, .jd-card, .meta-item"
  );

  hoverables.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(ring, {
        scale: 1.5,
        backgroundColor: "rgba(0, 229, 255, 0.2)",
        duration: 0.2,
      });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(ring, {
        scale: 1,
        backgroundColor: "transparent",
        duration: 0.2,
      });
    });
  });
}
