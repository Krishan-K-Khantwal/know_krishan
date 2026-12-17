document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("krishanDossierSection")) {
    initDossier();
  }
});

function initDossier() {
  "use strict";

  const CONFIG = {
    whatsappNumber: "917505380696",
    instagramHandle: "corny_ass_mofo_stayaway_",
  };

  const dossierSection = document.getElementById("krishanDossierSection");
  const canvas = document.getElementById("bgStopMotionCanvas");
  const ctx = canvas.getContext("2d");
  const storyTrack = document.getElementById("storyTrack");
  const hudBeat = document.getElementById("hudBeat");
  const hudFrame = document.getElementById("hudFrame");
  const hudProgressFill = document.getElementById("hudProgressFill");
  const swapFlowBadge = document.getElementById("swapFlowBadge");
  const marqueeTop = document.getElementById("marqueeTop");
  const marqueeBottom = document.getElementById("marqueeBottom");

  const headlines = Array.from(document.querySelectorAll("#krishanDossierSection .story-headline"));
  const scenePips = Array.from(document.querySelectorAll("#krishanDossierSection .scene-pip"));

  const toggleFacePanelBtn = document.getElementById("toggleFacePanelBtn");
  const faceBtnLabel = document.getElementById("faceBtnLabel");
  const facePopover = document.getElementById("facePopover");
  const closeFacePopover = document.getElementById("closeFacePopover");
  const faceUploadInput = document.getElementById("faceUploadInput");
  const uploadFaceText = document.getElementById("uploadFaceText");
  const faceSlidersWrap = document.getElementById("faceSlidersWrap");
  const faceZoom = document.getElementById("faceZoom");
  const facePanX = document.getElementById("facePanX");
  const facePanY = document.getElementById("facePanY");
  const zoomVal = document.getElementById("zoomVal");
  const panXVal = document.getElementById("panXVal");
  const panYVal = document.getElementById("panYVal");
  const resetFaceBtn = document.getElementById("resetFaceBtn");

  const dispatchText = document.getElementById("dispatchText");
  const whatsappBtn = document.getElementById("whatsappBtn");
  const copyDmBtn = document.getElementById("copyDmBtn");
  const copyToast = document.getElementById("copyToast");

  const TOTAL_FRAMES = 120;
  const BEATS = [
    {
      code: "01_WAKE_UP",
      accent: "#38BDF8",
      emojis: ["😴", "⏰", "💤"],
      inLabel: "",
      outLabel: "PAJAMAS →",
    },
    {
      code: "02_CHECK_WATCH",
      accent: "#FF5C5C",
      emojis: ["😱", "⌚", "💦"],
      inLabel: "← JACKET + WATCH",
      outLabel: "PAJAMAS →",
    },
    {
      code: "03_SPRINT_TO_CAFE",
      accent: "#F5B041",
      emojis: ["🏃", "💨", "🔥"],
      inLabel: "← SCARF + ZIP",
      outLabel: "TEE →",
    },
    {
      code: "04_SIT_AT_CAFE",
      accent: "#D9FF43",
      emojis: ["😅", "☕", "✨"],
      inLabel: "← CAFE FIT",
      outLabel: "RUNNING FIT →",
    },
    {
      code: "05_BOUQUET",
      accent: "#FB7185",
      emojis: ["💐", "😊", "❤️"],
      inLabel: "← BLAZER + FLOWERS",
      outLabel: "JACKET →",
    },
  ];

  let targetProgress = 0;
  let smoothProgress = 0;
  let lastDrawnStep = -1;
  let lastBeatIdx = -1;
  let impactRingLife = 0;
  let emojiParticles = [];
  const ambientPetals = [];
  let sectionActive = false;

  for (let i = 0; i < 18; i++) {
    ambientPetals.push({
      x: Math.random(),
      y: Math.random(),
      vy: 0.002 + Math.random() * 0.003,
      sway: Math.random() * Math.PI * 2,
      size: 4 + Math.random() * 4.5,
      color: i % 2 === 0 ? "#FB7185" : "#D9FF43",
    });
  }

  const faceState = { img: null, zoom: 1.15, panX: 0, panY: 0 };

  toggleFacePanelBtn.addEventListener("click", () => facePopover.classList.toggle("is-open"));
  closeFacePopover.addEventListener("click", () => facePopover.classList.remove("is-open"));

  faceUploadInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        faceState.img = img;
        faceSlidersWrap.classList.remove("is-disabled");
        faceBtnLabel.textContent = "Face Active";
        uploadFaceText.textContent = "Change Photo";
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  faceZoom.addEventListener("input", (e) => {
    faceState.zoom = parseFloat(e.target.value);
    zoomVal.textContent = `${faceState.zoom.toFixed(2)}x`;
  });
  facePanX.addEventListener("input", (e) => {
    faceState.panX = parseInt(e.target.value, 10);
    panXVal.textContent = `${faceState.panX}px`;
  });
  facePanY.addEventListener("input", (e) => {
    faceState.panY = parseInt(e.target.value, 10);
    panYVal.textContent = `${faceState.panY}px`;
  });
  resetFaceBtn.addEventListener("click", () => {
    faceState.img = null;
    faceState.zoom = 1.15;
    faceState.panX = 0;
    faceState.panY = 0;
    faceZoom.value = "1.15";
    facePanX.value = "0";
    facePanY.value = "0";
    zoomVal.textContent = "1.15x";
    panXVal.textContent = "0px";
    panYVal.textContent = "0px";
    faceUploadInput.value = "";
    faceSlidersWrap.classList.add("is-disabled");
    faceBtnLabel.textContent = "Swap Face";
    uploadFaceText.textContent = "Upload Selfie / Photo";
  });

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.max(1, Math.round(w * dpr));
    canvas.height = Math.max(1, Math.round(h * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas, { passive: true });
  resizeCanvas();

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }
  function jitter(seed, amp) {
    return Math.sin(seed * 12.9898 + 78.233) * amp;
  }
  function rrect(x, y, w, h, r) {
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
    else ctx.rect(x, y, w, h);
  }

  function spawnEmojiBurst(beatIdx, count) {
    const pool = BEATS[beatIdx].emojis;
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < count; i++) {
      const side = Math.random() < 0.5 ? -1 : 1;
      emojiParticles.push({
        emoji: pool[Math.floor(Math.random() * pool.length)],
        x: w / 2 + side * (36 + Math.random() * 72),
        y: h * 0.48 + (Math.random() - 0.5) * 44,
        vx: side * (0.45 + Math.random() * 1.25),
        vy: -(1.0 + Math.random() * 1.55),
        size: 20 + Math.random() * 12,
        rot: (Math.random() - 0.5) * 0.45,
        vrot: (Math.random() - 0.5) * 0.035,
        life: 1,
        decay: 0.013 + Math.random() * 0.01,
      });
    }
    if (emojiParticles.length > 28) emojiParticles = emojiParticles.slice(-28);
  }

  function drawGarment(kind, label, x, y, rot, scale, alpha, isIncoming) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);

    ctx.strokeStyle = isIncoming ? "rgba(217, 255, 67, 0.55)" : "rgba(255, 92, 92, 0.5)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(isIncoming ? -64 : 64, 0);
    ctx.lineTo(isIncoming ? -28 : 28, 0);
    ctx.stroke();

    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 14;
    if (kind === "pajamas") {
      ctx.fillStyle = "#64748B";
      rrect(-28, -28, 56, 58, 10);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.22)";
      ctx.fillRect(-26, -10, 52, 5);
      ctx.fillRect(-26, 7, 52, 5);
    } else if (kind === "openJacket") {
      ctx.fillStyle = "#27272A";
      rrect(-28, -30, 56, 60, 10);
      ctx.fill();
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(-10, -30, 20, 60);
      ctx.fillStyle = "#FF5C5C";
      ctx.beginPath();
      ctx.arc(15, -10, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (kind === "streetwear") {
      ctx.fillStyle = "#F5F2EA";
      rrect(-30, -30, 60, 62, 10);
      ctx.fill();
      ctx.fillStyle = "#181A20";
      ctx.fillRect(-11, -30, 22, 62);
      ctx.fillStyle = "#D8C39E";
      rrect(-24, -34, 48, 13, 6);
      ctx.fill();
    } else if (kind === "cafeZip") {
      ctx.fillStyle = "#F5F2EA";
      rrect(-28, -30, 56, 60, 10);
      ctx.fill();
      ctx.strokeStyle = "#6B7280";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -28);
      ctx.lineTo(0, 28);
      ctx.stroke();
      ctx.fillStyle = "#D8C39E";
      rrect(-22, -34, 44, 12, 5);
      ctx.fill();
    } else {
      ctx.fillStyle = "#1E1B4B";
      rrect(-30, -32, 60, 66, 10);
      ctx.fill();
      ctx.fillStyle = "#F8FAFC";
      ctx.beginPath();
      ctx.moveTo(-12, -32);
      ctx.lineTo(12, -32);
      ctx.lineTo(0, 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#D9FF43";
      ctx.fillRect(10, -6, 11, 6);
    }
    ctx.shadowBlur = 0;

    ctx.font = "700 9.5px ui-monospace, Menlo, monospace";
    const tw = ctx.measureText(label).width + 14;
    ctx.fillStyle = "rgba(9, 10, 13, 0.9)";
    rrect(-tw / 2, 38, tw, 18, 5);
    ctx.fill();
    ctx.strokeStyle = isIncoming ? "#D9FF43" : "#FF5C5C";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = isIncoming ? "#D9FF43" : "#FF8A8A";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, 0, 47);
    ctx.restore();
  }

  function drawCharacter(cx, cy, scale, pose, outfitIdx, step, popScale) {
    const jx = jitter(step * 1.3, 1.3);
    const jy = jitter(step * 2.1, 1.3);
    const jrot = jitter(step * 3.7, 0.012);

    ctx.save();
    ctx.translate(cx + jx, cy + jy);
    ctx.scale(scale * popScale, scale * popScale);
    ctx.rotate(pose.bodyTilt + jrot);

    ctx.fillStyle = "rgba(0,0,0,0.34)";
    ctx.beginPath();
    ctx.ellipse(0, 128, 48, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineCap = "round";
    ctx.lineWidth = 24;
    let legCol = "#383C44";
    let shoeCol = "#E8E6DF";
    if (outfitIdx === 0) {
      legCol = "#4B5563";
      shoeCol = "#CBD5E1";
    }
    if (outfitIdx === 4) {
      legCol = "#18181B";
      shoeCol = "#090A0D";
    }
    ctx.strokeStyle = legCol;
    ctx.beginPath();
    ctx.moveTo(-16, 48);
    ctx.lineTo(-16 + pose.lFootX, 114 + pose.lFootY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(16, 48);
    ctx.lineTo(16 + pose.rFootX, 114 + pose.rFootY);
    ctx.stroke();
    ctx.fillStyle = shoeCol;
    rrect(-30 + pose.lFootX, 108 + pose.lFootY, 28, 14, 7);
    ctx.fill();
    rrect(2 + pose.rFootX, 108 + pose.rFootY, 28, 14, 7);
    ctx.fill();

    ctx.save();
    ctx.translate(0, pose.torsoY);
    let sleeveCol = "#F5F2EA";

    if (outfitIdx === 0) {
      sleeveCol = "#64748B";
      ctx.fillStyle = "#64748B";
      rrect(-36, -32, 72, 92, 16);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.16)";
      ctx.fillRect(-34, -8, 68, 8);
      ctx.fillRect(-34, 16, 68, 8);
      ctx.fillRect(-34, 40, 68, 8);
    } else if (outfitIdx === 1) {
      ctx.fillStyle = "#F8FAFC";
      rrect(-30, -30, 60, 86, 14);
      ctx.fill();
      ctx.fillStyle = "#27272A";
      rrect(-36, -24, 24, 78, 10);
      ctx.fill();
    } else if (outfitIdx === 2) {
      ctx.fillStyle = "#DDD9CE";
      ctx.beginPath();
      ctx.arc(0, -34, 30, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = "#191B20";
      rrect(-24, -30, 48, 86, 14);
      ctx.fill();
      ctx.fillStyle = "#F5F2EA";
      rrect(-34, -32, 26, 86, 12);
      ctx.fill();
      rrect(8, -32, 26, 86, 12);
      ctx.fill();
      ctx.fillStyle = "#D8C39E";
      rrect(-26, -38, 52, 18, 9);
      ctx.fill();
      ctx.save();
      ctx.translate(-12, -24);
      ctx.rotate(0.58 + Math.sin(step * 0.9) * 0.3);
      rrect(-12, 0, 16, 56, 7);
      ctx.fill();
      ctx.restore();
    } else if (outfitIdx === 3) {
      ctx.fillStyle = "#F5F2EA";
      ctx.strokeStyle = "#D4CFC2";
      ctx.lineWidth = 1.5;
      rrect(-32, -32, 64, 86, 14);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "#8F95A0";
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(0, 50);
      ctx.stroke();
      ctx.fillStyle = "#D8C39E";
      rrect(-26, -38, 52, 18, 9);
      ctx.fill();
      rrect(4, -22, 16, 44, 7);
      ctx.fill();
    } else {
      sleeveCol = "#1E1B4B";
      ctx.fillStyle = "#1E1B4B";
      rrect(-34, -32, 68, 90, 14);
      ctx.fill();
      ctx.fillStyle = "#F8FAFC";
      ctx.beginPath();
      ctx.moveTo(-14, -32);
      ctx.lineTo(14, -32);
      ctx.lineTo(0, 16);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#D9FF43";
      ctx.beginPath();
      ctx.moveTo(12, -2);
      ctx.lineTo(24, -2);
      ctx.lineTo(20, -10);
      ctx.lineTo(14, -8);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#F5B041";
      ctx.beginPath();
      ctx.arc(0, 26, 3.2, 0, Math.PI * 2);
      ctx.arc(0, 42, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = sleeveCol;
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(-30, -20);
    ctx.lineTo(pose.lElbowX, pose.lElbowY);
    ctx.lineTo(pose.lHandX, pose.lHandY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(30, -20);
    ctx.lineTo(pose.rElbowX, pose.rElbowY);
    ctx.lineTo(pose.rHandX, pose.rHandY);
    ctx.stroke();
    ctx.fillStyle = "#D99B72";
    ctx.beginPath();
    ctx.arc(pose.lHandX, pose.lHandY, 9, 0, Math.PI * 2);
    ctx.arc(pose.rHandX, pose.rHandY, 9, 0, Math.PI * 2);
    ctx.fill();

    if (pose.showWatch) {
      ctx.fillStyle = "#14161B";
      ctx.fillRect(pose.lHandX - 6, pose.lHandY - 6, 12, 12);
      ctx.fillStyle = "#FF5C5C";
      ctx.beginPath();
      ctx.arc(pose.lHandX, pose.lHandY, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    ctx.translate(0, -68 + pose.headY);
    ctx.rotate(pose.headTilt);
    ctx.fillStyle = "#C98960";
    ctx.beginPath();
    ctx.arc(-28, 2, 7, 0, Math.PI * 2);
    ctx.arc(28, 2, 7, 0, Math.PI * 2);
    ctx.fill();

    if (faceState.img) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, 0, 30, 34, 0, 0, Math.PI * 2);
      ctx.clip();
      const img = faceState.img;
      const aspect = img.width / img.height;
      let drawW = 68 * faceState.zoom;
      let drawH = drawW / aspect;
      if (drawH < 68 * faceState.zoom) {
        drawH = 68 * faceState.zoom;
        drawW = drawH * aspect;
      }
      ctx.drawImage(img, -drawW / 2 + faceState.panX, -drawH / 2 + faceState.panY, drawW, drawH);
      ctx.restore();
      ctx.strokeStyle = "rgba(217, 255, 67, 0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 30, 34, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      const faceGrad = ctx.createRadialGradient(-8, -8, 6, 0, 0, 34);
      faceGrad.addColorStop(0, "#E8AF87");
      faceGrad.addColorStop(1, "#C7855B");
      ctx.fillStyle = faceGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 28, 32, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#2B201A";
      const hs = outfitIdx === 0 ? 4 : 0;
      [
        [-22 - hs, -16, 13],
        [-12, -26 - hs, 15],
        [0, -29, 16],
        [13, -26 - hs, 15],
        [23 + hs, -15, 13],
        [-26, -6, 10],
        [26, -6, 10],
        [-6, -18, 12],
        [9, -18, 12],
      ].forEach(([hx, hy, hr]) => {
        ctx.beginPath();
        ctx.arc(hx, hy, hr, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = "#241B15";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-17, -6 + pose.browOffset);
      ctx.lineTo(-6, -8 + pose.browOffset);
      ctx.moveTo(6, -8 + pose.browOffset);
      ctx.lineTo(17, -6 + pose.browOffset);
      ctx.stroke();

      if (pose.eyesClosed) {
        ctx.strokeStyle = "#1E1612";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(-15, 2);
        ctx.lineTo(-6, 2);
        ctx.moveTo(6, 2);
        ctx.lineTo(15, 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = "#1E1612";
        const er = pose.eyesWide ? 4.4 : 3.4;
        ctx.beginPath();
        ctx.arc(-11, 2, er, 0, Math.PI * 2);
        ctx.arc(11, 2, er, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(-12, 0.5, 1.3, 0, Math.PI * 2);
        ctx.arc(10, 0.5, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.strokeStyle = "#6E3524";
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      if (pose.mouth === "sleepy") ctx.arc(0, 17, 4, 0, Math.PI * 2);
      else if (pose.mouth === "panic") {
        ctx.ellipse(0, 17, 7, 9, 0, 0, Math.PI * 2);
        ctx.fillStyle = "#5B2222";
        ctx.fill();
      } else if (pose.mouth === "smile")
        ctx.arc(0, 11, 11, 0.2 * Math.PI, 0.8 * Math.PI);
      else ctx.arc(0, 14, 7, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      if (pose.blush) {
        ctx.fillStyle = "rgba(255, 92, 92, 0.28)";
        ctx.beginPath();
        ctx.ellipse(-18, 10, 6, 3.5, 0, 0, Math.PI * 2);
        ctx.ellipse(18, 10, 6, 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    if (pose.showBouquet) {
      ctx.save();
      ctx.translate(0, 18);
      ctx.scale(pose.bouquetScale, pose.bouquetScale);
      ctx.fillStyle = "#D9B382";
      ctx.beginPath();
      ctx.moveTo(-26, -12);
      ctx.lineTo(26, -12);
      ctx.lineTo(6, 42);
      ctx.lineTo(-6, 42);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#D9FF43";
      ctx.beginPath();
      ctx.ellipse(-8, 16, 8, 4, -0.3, 0, Math.PI * 2);
      ctx.ellipse(8, 16, 8, 4, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3B7A57";
      ctx.beginPath();
      ctx.arc(-18, -18, 10, 0, Math.PI * 2);
      ctx.arc(18, -18, 10, 0, Math.PI * 2);
      ctx.arc(0, -24, 12, 0, Math.PI * 2);
      ctx.fill();
      [
        [-14, -18, 8.5, "#FF5C5C"],
        [14, -17, 8.5, "#FFB347"],
        [0, -26, 9.5, "#FF758F"],
        [-6, -12, 7.5, "#FFF3B0"],
        [7, -11, 7.5, "#FF5C5C"],
      ].forEach(([fx, fy, fr, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFE66D";
        ctx.beginPath();
        ctx.arc(fx, fy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();
  }

  function renderScene(progress) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const step = Math.floor(progress * TOTAL_FRAMES);
    const beatFloat = progress * 5;
    const beatIdx = Math.min(4, Math.floor(beatFloat));
    const localT = clamp(beatFloat - beatIdx, 0, 1);

    ctx.clearRect(0, 0, w, h);

    if (beatIdx === 0) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#141328");
      g.addColorStop(0.6, "#2A2036");
      g.addColorStop(1, "#12101A");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255, 224, 150, 0.1)";
      rrect(w * 0.62, h * 0.24, w * 0.28, h * 0.2, 14);
      ctx.fill();
      ctx.fillStyle = "#263042";
      rrect(0, h * 0.78, w, h * 0.26, 24);
      ctx.fill();
      const ax = w * 0.16;
      const ay = h * 0.75;
      ctx.fillStyle = "#FF5C5C";
      ctx.beginPath();
      ctx.arc(ax, ay, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 92, 92, 0.55)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(ax, ay, 16 + ((step * 3) % 22), Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    } else if (beatIdx === 1) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#2A1218");
      g.addColorStop(1, "#0F0C12");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      const pulse = 1 + Math.sin(step * 1.1) * 0.08;
      ctx.strokeStyle = "rgba(255, 92, 92, 0.34)";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.64, Math.min(w, h) * 0.34 * pulse, 0, Math.PI * 2);
      ctx.stroke();
    } else if (beatIdx === 2) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#132030");
      g.addColorStop(0.7, "#223244");
      g.addColorStop(1, "#101218");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      const offset = (localT * 320) % w;
      ctx.fillStyle = "rgba(9, 10, 13, 0.55)";
      for (let i = -1; i <= Math.ceil(w / 90) + 1; i++) {
        ctx.fillRect(i * 96 - offset * 0.7, h * 0.44, 62, h * 0.4);
      }
      ctx.strokeStyle = "rgba(245, 176, 65, 0.35)";
      ctx.lineWidth = 2;
      for (let i = 0; i < 12; i++) {
        const ly = h * (0.28 + i * 0.055);
        const lx = w - ((step * 52 + i * 113) % (w + 150));
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + 64, ly);
        ctx.stroke();
      }
      ctx.fillStyle = "#0F1116";
      ctx.fillRect(0, h * 0.82, w, h * 0.22);
    } else if (beatIdx === 3) {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#241913");
      g.addColorStop(1, "#120E0C");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      const lamp = ctx.createRadialGradient(
        w / 2,
        h * 0.32,
        10,
        w / 2,
        h * 0.32,
        Math.max(w, h) * 0.48
      );
      lamp.addColorStop(0, "rgba(255, 210, 125, 0.35)");
      lamp.addColorStop(1, "rgba(255, 210, 125, 0)");
      ctx.fillStyle = lamp;
      ctx.fillRect(0, 0, w, h);
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#271D15");
      g.addColorStop(0.55, "#191B26");
      g.addColorStop(1, "#110E14");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      const halo = ctx.createRadialGradient(
        w / 2,
        h * 0.62,
        14,
        w / 2,
        h * 0.62,
        Math.min(w, h) * 0.48
      );
      halo.addColorStop(0, "rgba(251, 113, 133, 0.24)");
      halo.addColorStop(1, "rgba(251, 113, 133, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);
      ambientPetals.forEach((pt) => {
        pt.y = (pt.y + pt.vy) % 1;
        const px = pt.x * w + Math.sin(step * 0.15 + pt.sway) * 18;
        const py = pt.y * h;
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    const kindByBeat = ["pajamas", "openJacket", "streetwear", "cafeZip", "blazer"];
    let outfitOnBody = beatIdx;
    let popScale = 1;
    const isSwapping = beatIdx > 0 && localT < 0.45;
    if (beatIdx > 0 && localT < 0.24) outfitOnBody = beatIdx - 1;
    else if (beatIdx > 0 && localT >= 0.24 && localT < 0.36) {
      popScale = 1 + Math.sin(((localT - 0.24) / 0.12) * Math.PI) * 0.09;
    }

    const charScale = Math.min(w / 340, h / 560) * 1.18;
    const cx = w / 2;
    const cy = h * 0.66;

    const pose = {
      bodyTilt: 0,
      torsoY: 0,
      headY: 0,
      headTilt: 0,
      lFootX: 0,
      lFootY: 0,
      rFootX: 0,
      rFootY: 0,
      lElbowX: -48,
      lElbowY: 8,
      lHandX: -46,
      lHandY: 38,
      rElbowX: 48,
      rElbowY: 8,
      rHandX: 46,
      rHandY: 38,
      eyesClosed: false,
      eyesWide: false,
      browOffset: 0,
      mouth: "neutral",
      showWatch: false,
      showBouquet: false,
      bouquetScale: 1,
      blush: false,
    };

    if (beatIdx === 0) {
      pose.eyesClosed = localT < 0.7;
      pose.mouth = "sleepy";
      const stretch = Math.sin(localT * Math.PI);
      pose.lElbowX = -48;
      pose.lElbowY = -34 * stretch;
      pose.lHandX = -42;
      pose.lHandY = -64 * stretch + 10;
      pose.rElbowX = 48;
      pose.rElbowY = -34 * stretch;
      pose.rHandX = 42;
      pose.rHandY = -64 * stretch + 10;
    } else if (beatIdx === 1) {
      pose.eyesWide = true;
      pose.browOffset = -4;
      pose.mouth = "panic";
      pose.showWatch = true;
      pose.headTilt = -0.14;
      pose.lElbowX = -42;
      pose.lElbowY = 0;
      pose.lHandX = -10;
      pose.lHandY = -14;
      pose.rElbowX = 50;
      pose.rElbowY = -8;
      pose.rHandX = 54;
      pose.rHandY = -36;
    } else if (beatIdx === 2) {
      const stride = Math.sin(step * 0.9);
      pose.bodyTilt = 0.14;
      pose.torsoY = -Math.abs(stride) * 10;
      pose.lFootX = stride * 26;
      pose.lFootY = -Math.max(0, stride) * 18;
      pose.rFootX = -stride * 26;
      pose.rFootY = -Math.max(0, -stride) * 18;
      pose.lElbowX = -38 + stride * 12;
      pose.lHandX = -22 + stride * 24;
      pose.lHandY = -10;
      pose.rElbowX = 38 - stride * 12;
      pose.rHandX = 22 - stride * 24;
      pose.rHandY = -10;
      pose.eyesWide = true;
    } else if (beatIdx === 3) {
      pose.torsoY = Math.sin(step * 0.5) * 3;
      pose.mouth = "smile";
      pose.lElbowX = -46;
      pose.lElbowY = 14;
      pose.lHandX = -28;
      pose.lHandY = 30;
      pose.rElbowX = 46;
      pose.rElbowY = 14;
      pose.rHandX = 28;
      pose.rHandY = 30;
    } else {
      pose.mouth = "smile";
      pose.blush = true;
      pose.showBouquet = true;
      pose.bouquetScale = 0.8 + Math.min(1, localT * 1.4) * 0.34;
      pose.lElbowX = -44;
      pose.lElbowY = 10;
      pose.lHandX = -18;
      pose.lHandY = 20;
      pose.rElbowX = 44;
      pose.rElbowY = 10;
      pose.rHandX = 18;
      pose.rHandY = 20;
    }

    drawCharacter(cx, cy, charScale, pose, outfitOnBody, step, popScale);

    if (impactRingLife > 0.02) {
      const ringR = 45 + (1 - impactRingLife) * 145;
      ctx.save();
      ctx.globalAlpha = impactRingLife;
      ctx.strokeStyle = BEATS[beatIdx].accent;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy - 6, ringR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      impactRingLife *= 0.86;
    }

    if (isSwapping) {
      const swapT = easeOutCubic(localT / 0.45);
      const inX = -60 + swapT * (cx + 60);
      const inRot = (1 - swapT) * -0.45;
      const inAlpha = localT < 0.28 ? 1 : 1 - (localT - 0.28) / 0.17;
      const outX = cx + swapT * (w + 100 - cx);
      const outRot = swapT * 0.48;
      const outAlpha = localT < 0.18 ? 0 : 1 - (localT - 0.18) / 0.27;
      drawGarment(
        kindByBeat[beatIdx],
        BEATS[beatIdx].inLabel,
        inX,
        cy - 6,
        inRot,
        1.04,
        clamp(inAlpha, 0, 1),
        true
      );
      drawGarment(
        kindByBeat[beatIdx - 1],
        BEATS[beatIdx].outLabel,
        outX,
        cy - 10,
        outRot,
        0.96,
        clamp(outAlpha, 0, 1),
        false
      );
    }

    if (beatIdx >= 3) {
      ctx.fillStyle = "#4A3323";
      rrect(w * 0.08, h * 0.82, w * 0.84, 24, 12);
      ctx.fill();
      ctx.fillStyle = "#261911";
      ctx.fillRect(w * 0.15, h * 0.82 + 24, w * 0.7, h * 0.22);
      const cupX = Math.min(w - 64, w * 0.68);
      const cupY = h * 0.77;
      ctx.fillStyle = "#F4F1EA";
      rrect(cupX, cupY, 26, 22, 4);
      ctx.fill();
      ctx.fillStyle = "#4A2C2A";
      ctx.fillRect(cupX + 3, cupY + 2, 20, 4);
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 2;
      for (let s = 0; s < 2; s++) {
        const sx = cupX + 8 + s * 10;
        const sy = cupY - 4 - ((step * 2 + s * 9) % 18);
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx + Math.sin(step * 0.4 + s) * 5, sy - 8, sx, sy - 16);
        ctx.stroke();
      }
    }

    for (let i = emojiParticles.length - 1; i >= 0; i--) {
      const p = emojiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      p.life -= p.decay;
      if (p.life <= 0) {
        emojiParticles.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = clamp(p.life, 0, 1);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.font = `${Math.round(p.size)}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.emoji, 0, 0);
      ctx.restore();
    }
  }

  function computeStoryProgress() {
    const scrollable = Math.max(1, storyTrack.offsetHeight - window.innerHeight);
    return clamp(-storyTrack.getBoundingClientRect().top / scrollable, 0, 1);
  }

  function updateSectionVisibility() {
    const secRect = dossierSection.getBoundingClientRect();
    const trackRect = storyTrack.getBoundingClientRect();
    const vh = window.innerHeight;

    const isInDossier = secRect.top < vh * 0.85 && secRect.bottom > vh * 0.15;
    const isInStoryTrack = trackRect.top < vh * 0.75 && trackRect.bottom > vh * 0.25;

    if (isInDossier !== sectionActive) {
      sectionActive = isInDossier;
      dossierSection.classList.toggle("is-section-active", sectionActive);
    }

    dossierSection.classList.toggle("is-hud-visible", isInStoryTrack);
    if (!isInStoryTrack) {
      facePopover.classList.remove("is-open");
    }
  }

  function updateStoryUI(progress) {
    const frameNum = Math.min(
      TOTAL_FRAMES,
      Math.max(1, Math.round(progress * (TOTAL_FRAMES - 1)) + 1)
    );
    const beatIdx = Math.min(4, Math.floor(progress * 5));

    hudProgressFill.style.transform = `scaleX(${progress.toFixed(4)})`;
    hudFrame.textContent = `${String(frameNum).padStart(3, "0")} / ${TOTAL_FRAMES}`;

    const shift = (progress - 0.5) * 260;
    marqueeTop.style.transform = `translate3d(${-shift.toFixed(2)}px, 0, 0)`;
    marqueeBottom.style.transform = `translate3d(${shift.toFixed(2)}px, 0, 0)`;

    if (beatIdx !== lastBeatIdx) {
      lastBeatIdx = beatIdx;
      const b = BEATS[beatIdx];
      dossierSection.style.setProperty("--active-accent", b.accent);
      hudBeat.textContent = b.code;
      swapFlowBadge.textContent =
        beatIdx === 0
          ? "SWIPE UP FOR L→R OUTFIT SWAP"
          : `${b.inLabel}  |  ${b.outLabel}`;

      if (beatIdx > 0) impactRingLife = 1.0;
      spawnEmojiBurst(beatIdx, 5);

      headlines.forEach((h, i) => h.classList.toggle("is-active", i === beatIdx));
      scenePips.forEach((pip, i) => pip.classList.toggle("is-active", i === beatIdx));
    }
  }

  function tick() {
    updateSectionVisibility();
    targetProgress = computeStoryProgress();
    smoothProgress += (targetProgress - smoothProgress) * 0.14;
    if (Math.abs(targetProgress - smoothProgress) < 0.0008) smoothProgress = targetProgress;

    updateStoryUI(smoothProgress);

    if (sectionActive) {
      const step = Math.floor(smoothProgress * TOTAL_FRAMES);
      if (step !== lastDrawnStep) {
        lastDrawnStep = step;
        if (step % 8 === 0) {
          spawnEmojiBurst(Math.min(4, Math.floor(smoothProgress * 5)), 1);
        }
      }
      renderScene(smoothProgress);
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed", "is-stamped");
          }
        });
      },
      { threshold: 0.35 }
    );

    document
      .querySelectorAll("#krishanDossierSection .redact-bar, #krishanDossierSection .stamp-badge")
      .forEach((el) => revealObserver.observe(el));

    const sidePromptObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.25 }
    );

    document
      .querySelectorAll("#krishanDossierSection .side-prompt-card")
      .forEach((card) => sidePromptObserver.observe(card));
  } else {
    document
      .querySelectorAll("#krishanDossierSection .redact-bar")
      .forEach((el) => el.classList.add("is-revealed"));
    document
      .querySelectorAll("#krishanDossierSection .side-prompt-card")
      .forEach((card) => card.classList.add("is-visible"));
  }

  const dateState = {
    vibe: "Street Food Crawl (momos + gol gappe)",
    pace: "Low-Key & Chill",
    snack: "Hot Momos",
  };

  function buildDispatchMessage() {
    return `Hey Krishan! I scrolled through KRISHAN.EXE and watched you sprint for that bouquet. Booking: ${dateState.vibe}. Pace: ${dateState.pace}. Snack priority: ${dateState.snack}. Confirm availability.`;
  }

  function syncDateSelector() {
    const msg = buildDispatchMessage();
    dispatchText.textContent = `"${msg}"`;
    const cleanNum = CONFIG.whatsappNumber.replace(/\D/g, "");
    whatsappBtn.href = `https://wa.me/${cleanNum}?text=${encodeURIComponent(msg)}`;
  }

  function bindOptionGroup(groupId, stateKey) {
    const btns = Array.from(document.querySelectorAll(`#${groupId} .opt-btn`));
    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        btns.forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        dateState[stateKey] = btn.getAttribute("data-val");
        syncDateSelector();
      });
    });
  }

  bindOptionGroup("vibeGroup", "vibe");
  bindOptionGroup("paceGroup", "pace");
  bindOptionGroup("snackGroup", "snack");

  copyDmBtn.addEventListener("click", () => {
    const msg = buildDispatchMessage();
    const textarea = document.createElement("textarea");
    textarea.value = msg;
    textarea.setAttribute("readonly", "");
    textarea.className = "fixed opacity-0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      copyDmBtn.classList.add("is-copied");
      copyToast.classList.add("is-visible");
      setTimeout(() => {
        copyDmBtn.classList.remove("is-copied");
        copyToast.classList.remove("is-visible");
      }, 2400);
    } catch (err) {
      // Graceful fallback
    }
    document.body.removeChild(textarea);
  });

  syncDateSelector();
  updateSectionVisibility();
  updateStoryUI(0);
  spawnEmojiBurst(0, 3);
  renderScene(0);
  requestAnimationFrame(tick);
}
