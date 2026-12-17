const DRIFT_ROWS = [
  {
    offset: "",
    images: ["pic1.jpg", "pic2.jpg", "pic3.jpg", "pic4.jpg", "casual.png", "pic1.jpg", "pic2.jpg"],
  },
  {
    offset: "-translate-x-[120px]",
    images: ["casual.png", "pic3.jpg", "pic1.jpg", "formal.png", "pic2.jpg", "pic3.jpg", "casual.png"],
  },
  {
    offset: "-translate-x-[50px]",
    images: ["pic4.jpg", "casual.png", "pic1.jpg", "pic2.jpg", "pic3.jpg", "pic4.jpg", "pic1.jpg"],
  },
  {
    offset: "-translate-x-[160px]",
    images: ["pic2.jpg", "pic3.jpg", "casual.png", "pic1.jpg", "pic4.jpg", "pic2.jpg", "pic3.jpg"],
  },
];

const DRIFT_CELL_CLASS =
  "drift-cell w-[140px] h-[105px] min-[901px]:w-[220px] min-[901px]:h-[160px] bg-white border-[3px] border-ink rounded-lg shadow-block overflow-hidden relative flex items-center justify-center transition-all duration-200 cursor-pointer shrink-0 hover:scale-110 hover:shadow-blockHover hover:z-10";

document.addEventListener("DOMContentLoaded", () => {
  const board = document.getElementById("driftBoard");
  if (!board) return;

  board.innerHTML = DRIFT_ROWS.map((row) => {
    const cells = row.images
      .map(
        (image) =>
          `<div class="${DRIFT_CELL_CLASS}"><img class="w-full h-full object-cover block pointer-events-none" src="images/${image}" alt="Photo" /></div>`
      )
      .join("");
    return `<div class="flex gap-5 ${row.offset}">${cells}</div>`;
  }).join("");

  initDriftWall();
});

function initDriftWall() {
  const stage = document.querySelector(".drift-stage");
  const board = document.getElementById("driftBoard");
  if (!stage || !board) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  function updateCoordinates(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width - 0.5;
    const y = (clientY - rect.top) / rect.height - 0.5;
    const isMobile = window.innerWidth <= 900;
    targetX = x * (isMobile ? -100 : -260);
    targetY = y * (isMobile ? -60 : -140);
  }

  stage.addEventListener("mousemove", (e) => updateCoordinates(e.clientX, e.clientY));

  stage.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length > 0) {
        updateCoordinates(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: true }
  );

  stage.addEventListener("mouseleave", () => {
    targetX = 0;
    targetY = 0;
  });

  function animateDrift() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    const isMobile = window.innerWidth <= 900;
    const baseRotation = isMobile ? -6 : -10;
    const baseScale = isMobile ? 0.95 : 1.2;
    board.style.transform = `rotate(${baseRotation}deg) scale(${baseScale}) translate3d(${currentX}px, ${currentY}px, 0)`;
    requestAnimationFrame(animateDrift);
  }

  animateDrift();
}
