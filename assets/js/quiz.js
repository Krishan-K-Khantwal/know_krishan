const QUIZ_QUESTIONS = [
  {
    question: "Ideal First Date Scenario?",
    options: [
      { label: "☕ Chai stall, spicy street food &amp; non-stop gossip", score: 98 },
      { label: "🌌 Holding hands watching stars with lofi", score: 85 },
      { label: "😂 Laughing together until our stomachs hurt", score: 92 },
      { label: "🏃 Run a 10K marathon at 6:00 AM", score: 20 },
    ],
  },
  {
    question: "Gol Gappe &amp; Food Philosophy?",
    options: [
      { label: "🔥 Extra theekha pani + mandatory sukha puri", score: 100 },
      { label: "🍕 Bringing snacks for two just to share taste", score: 80 },
      { label: "🥗 Bland salad only, no chatpata cravings", score: 40 },
      { label: "💖 Will eat however you want Kucchu Puchu", score: 40 },
    ],
  },
  {
    question: "The Animal Kingdom Verdict?",
    options: [
      { label: "🐕 Dogs are priority babies at every event", score: 100 },
      { label: "🐾 Cute from afar, respectful distance", score: 50 },
      { label: "🚫 Hating dogs / liking cats exclusively", score: 15 },
      { label: "💁🏻 Dogs are cute , so are cats", score: 68 },
    ],
  },
  {
    question: "Night Routine Protocol?",
    options: [
      { label: "🌙 Saying 'good night bachha' without fail", score: 69 },
      { label: "🎧 Late night music talks &amp; reels dump", score: 75 },
      { label: "👻 Sleeping mid-convo with zero warning", score: 20 },
      { label: "🤗 Asking about each others day, and Bitching", score: 100 },
    ],
  },
  {
    question: "When Weekend Plans Cancel Last Minute?",
    options: [
      { label: "🛋️ Instant cozy movie night &amp; ordering late desserts", score: 68 },
      { label: "🚗 Spontaneous night drive to find tea stalls", score: 80 },
      { label: "😤 Pout and ruin the rest of the weekend", score: 30 },
      { label: "💃 Dancing and cookin together", score: 100 },
    ],
  },
  {
    question: "3 AM Unhinged Meme Protocol?",
    options: [
      { label: "📱 Spam my DMs instantly with zero context", score: 100 },
      { label: "💾 Save it to show me in person tomorrow", score: 75 },
      { label: "😴 Go to sleep like a normal adult", score: 20 },
      { label: "😩 Send funny couple reels saying \"us\"", score: 30 },
    ],
  },
  {
    question: "When The Existential Dread Hits?",
    options: [
      { label: "🌌 Stare at the ceiling and talk about the universe", score: 86 },
      { label: "🤡 Make a concerningly dark joke and move on", score: 85 },
      { label: "🧱 Shut down entirely and push everyone away", score: 15 },
      { label: "🫶 Talk about it with me", score: 100 },
    ],
  },
  {
    question: "Your Core Philosophy on Love?",
    options: [
      { label: "🏗️ It’s a daily choice to build a safe, peaceful space", score: 100 },
      { label: "🌪️ It’s spontaneous, chaotic energy and endless fun", score: 80 },
      { label: "🎬 If it isn't effortless like a movie, I'm out", score: 20 },
      { label: "☺️ If It’s youuu its perfect", score: 30 },
    ],
  },
];

const QUIZ_CARD_CLASS =
  "quiz-card flex flex-col [grid-area:1/1] opacity-0 invisible translate-x-10 scale-[0.98] transition-[opacity,transform,visibility] duration-[350ms] ease-[cubic-bezier(0.2,0.9,0.4,1)] pointer-events-none z-[1] [&.active]:opacity-100 [&.active]:visible [&.active]:translate-x-0 [&.active]:scale-100 [&.active]:pointer-events-auto [&.active]:z-[2]";

const QUIZ_BUTTON_CLASS =
  "quiz-btn bg-white border-2 border-ink px-3 py-[10px] min-[901px]:px-4 min-[901px]:py-3 font-bold text-[0.88rem] min-[901px]:text-[0.95rem] text-left cursor-pointer shadow-[3px_3px_0px_#121212] transition-all duration-150 rounded-lg hover:bg-pop-cyan hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[5px_5px_0px_#121212] [&.selected]:!bg-pop-yellow [&.selected]:!translate-x-[2px] [&.selected]:!translate-y-[2px] [&.selected]:!shadow-[1px_1px_0px_#121212]";

document.addEventListener("DOMContentLoaded", () => {
  if (document.querySelector(".quiz-deck-container")) {
    renderQuizCards();
    initCompatibilityQuiz();
  }
});

function renderQuizCards() {
  const resultCard = document.querySelector(".card-results");
  if (!resultCard) return;

  const html = QUIZ_QUESTIONS.map((item, index) => {
    const step = index + 1;
    const options = item.options
      .map(
        (option) =>
          `<button type="button" class="${QUIZ_BUTTON_CLASS}" data-score="${option.score}">${option.label}</button>`
      )
      .join("");

    return `
      <div class="${QUIZ_CARD_CLASS}" data-step="${step}">
        <span class="text-[0.8rem] font-bold uppercase text-pop-purple mb-[6px]">Question ${step} of ${QUIZ_QUESTIONS.length}</span>
        <h3 class="font-display text-[1.15rem] min-[901px]:text-[1.35rem] mb-4">${item.question}</h3>
        <div class="grid grid-cols-1 gap-[10px] w-full">${options}</div>
      </div>`;
  }).join("");

  resultCard.insertAdjacentHTML("beforebegin", html);
}

function initCompatibilityQuiz() {
  const cards = document.querySelectorAll(".quiz-card");
  const startBtn = document.getElementById("startQuizBtn");
  const prevBtn = document.getElementById("prevCardBtn");
  const nextBtn = document.getElementById("nextCardBtn");
  const navControls = document.getElementById("deckNavControls");
  const progressLabel = document.getElementById("stepProgressLabel");
  const retakeBtn = document.getElementById("retakeBtn");

  const scoreNum = document.getElementById("scoreNumber");
  const verdict = document.getElementById("scoreVerdict");
  const subtext = document.getElementById("scoreSubtext");
  const matchBtn = document.getElementById("matchBtn");

  const totalQuestions = QUIZ_QUESTIONS.length;
  let currentStep = 0;
  const userAnswers = {};

  function showStep(step) {
    currentStep = step;
    cards.forEach((card) => {
      card.classList.toggle("active", parseInt(card.dataset.step, 10) === currentStep);
    });

    if (currentStep === 0) {
      if (navControls) {
        navControls.classList.add("hidden");
        navControls.classList.remove("flex");
      }
      if (progressLabel) progressLabel.innerText = "Ready to begin";
    } else if (currentStep >= 1 && currentStep <= totalQuestions) {
      if (navControls) {
        navControls.classList.remove("hidden");
        navControls.classList.add("flex");
      }
      if (progressLabel) progressLabel.innerText = `Step ${currentStep} of ${totalQuestions}`;
      if (prevBtn) prevBtn.classList.toggle("hidden", currentStep === 1);

      if (nextBtn) {
        nextBtn.disabled = !userAnswers[currentStep];
        nextBtn.innerText =
          currentStep === totalQuestions ? "Finish & Compute 🎯" : "Next →";
      }
    } else if (currentStep === 9) {
      if (navControls) {
        navControls.classList.add("hidden");
        navControls.classList.remove("flex");
      }
      if (progressLabel) progressLabel.innerText = "Completed ✨";
      computeFinalScore();
    }
  }

  document.querySelectorAll(".quiz-card[data-step]").forEach((card) => {
    const qIndex = parseInt(card.dataset.step, 10);
    if (qIndex < 1 || qIndex > totalQuestions) return;

    const qButtons = card.querySelectorAll(".quiz-btn");
    qButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        qButtons.forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
        userAnswers[qIndex] = parseInt(btn.dataset.score, 10);
        if (nextBtn) nextBtn.disabled = false;
      });
    });
  });

  if (startBtn) startBtn.addEventListener("click", () => showStep(1));
  if (prevBtn) prevBtn.addEventListener("click", () => showStep(currentStep - 1));

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showStep(currentStep < totalQuestions ? currentStep + 1 : 9);
    });
  }

  if (retakeBtn) {
    retakeBtn.addEventListener("click", () => {
      document.querySelectorAll(".quiz-btn").forEach((b) => b.classList.remove("selected"));
      Object.keys(userAnswers).forEach((key) => delete userAnswers[key]);
      if (matchBtn) matchBtn.classList.remove("pass", "fail");
      showStep(0);
    });
  }

  function averageScore() {
    const scores = Object.values(userAnswers);
    return Math.round(scores.reduce((a, b) => a + b, 0) / (scores.length || 1));
  }

  function computeFinalScore() {
    const average = averageScore();
    animateCounter(scoreNum, average);
    if (matchBtn) matchBtn.classList.remove("pass", "fail");

    if (average >= 60) {
      if (subtext) subtext.innerText = "✅ Compatibility Threshold Surpassed!";
      if (verdict) {
        verdict.innerHTML =
          "<strong class=\"font-bold\">Soulmate Energy!</strong> We have high synergy and chaotic masti.";
      }
      if (matchBtn) {
        matchBtn.classList.add("pass");
        matchBtn.innerText = "🚀 Swipe Right / Lock In Date!";
      }
    } else {
      if (subtext) subtext.innerText = "❌ Compatibility Threshold Failed!";
      if (verdict) {
        verdict.innerHTML =
          "<strong class=\"font-bold\">Zero Synergy.</strong> We would disagree on snacks, dogs, and sleep schedules.";
      }
      if (matchBtn) {
        matchBtn.classList.add("fail");
        matchBtn.innerText = "💀 Better luck next life!";
      }
    }
  }

  if (matchBtn) {
    matchBtn.addEventListener("click", () => {
      if (averageScore() >= 60) {
        fireConfetti();
        matchBtn.innerText = "✨ Opening WhatsApp...";
        setTimeout(() => {
          window.location.href = "https://wa.me/917505380696?text=HEY!!%20Cutie!";
        }, 2000);
      } else {
        fireFailureRain();
        gsap.fromTo(
          matchBtn,
          { x: -10 },
          {
            x: 10,
            duration: 0.08,
            repeat: 5,
            yoyo: true,
            onComplete: () => gsap.set(matchBtn, { x: 0 }),
          }
        );
      }
    });
  }
}

function animateCounter(element, target) {
  if (!element) return;
  let current = 0;
  const step = Math.ceil(target / 20) || 1;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.innerText = current;
  }, 25);
}

function fireConfetti() {
  if (typeof confetti !== "function") return;
  confetti({
    particleCount: 120,
    spread: 70,
    origin: { y: 0.7 },
    colors: ["#ff4071", "#00e5ff", "#ffe600", "#7000ff"],
  });
}

function fireFailureRain() {
  if (typeof confetti !== "function") return;
  const sadShapes = [
    confetti.shapeFromText({ text: "💀", scalar: 2 }),
    confetti.shapeFromText({ text: "💔", scalar: 2 }),
    confetti.shapeFromText({ text: "🥀", scalar: 2 }),
  ];
  confetti({
    particleCount: 40,
    spread: 100,
    startVelocity: 15,
    gravity: 1.2,
    ticks: 200,
    origin: { y: 0 },
    shapes: sadShapes,
    scalar: 2,
  });
}
