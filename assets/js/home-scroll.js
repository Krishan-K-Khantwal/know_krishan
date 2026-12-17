if (typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("layerFormal")) {
    initScrollAnimations();
  }
});

function initScrollAnimations() {
  const layers = {
    formal: document.getElementById("layerFormal"),
    casual: document.getElementById("layerCasual"),
    beach: document.getElementById("layerBeach"),
    quiz: document.getElementById("layerQuiz"),
  };
  const dots = [
    document.getElementById("dot1"),
    document.getElementById("dot2"),
    document.getElementById("dot3"),
    document.getElementById("dot4"),
  ];

  const stageTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".scroll-container",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.8,
      onUpdate: (self) => {
        const p = self.progress;
        if (p < 0.25) updateHUD(1);
        else if (p < 0.58) updateHUD(2);
        else if (p < 0.9) updateHUD(3);
        else updateHUD(4);
      },
    },
  });

  stageTimeline
    .fromTo(layers.formal, { opacity: 1 }, { opacity: 0, duration: 1, ease: "power1.inOut" }, 0)
    .fromTo(layers.casual, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.inOut" }, 0)
    .fromTo(layers.casual, { opacity: 1 }, { opacity: 0, duration: 1, ease: "power1.inOut" }, 1)
    .fromTo(layers.beach, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.inOut" }, 1)
    .fromTo(layers.beach, { opacity: 1 }, { opacity: 0, duration: 1, ease: "power1.inOut" }, 2)
    .fromTo(layers.quiz, { opacity: 0 }, { opacity: 1, duration: 1, ease: "power1.inOut" }, 2);

  function updateHUD(step) {
    dots.forEach((dot) => dot && dot.classList.remove("active"));
    if (dots[step - 1]) dots[step - 1].classList.add("active");
  }

  gsap.utils.toArray(".panel").forEach((panel) => {
    gsap.from(panel.children, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      scrollTrigger: {
        trigger: panel,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  });
}
