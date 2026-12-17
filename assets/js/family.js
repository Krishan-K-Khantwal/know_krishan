const FAMILY_SECTIONS = [
  {
    trackId: "trackSas",
    folder: "parivar",
    images: ["41.jpg", "42.jpg", "43.jpg", "44.jpg", "45.jpg", "46.jpg"],
    alt: "Family photo",
  },
  {
    trackId: "trackBehens",
    folder: "bhai",
    images: [
      "11.jpg",
      "12.jpg",
      "13.jpg",
      "14.jpg",
      "15.jpg",
      "16.jpg",
      "17.jpg",
      "18.jpg",
      "11.jpg",
      "12.jpg",
      "13.jpg",
      "14.jpg",
    ],
    alt: "Family photo",
  },
  {
    trackId: "trackChudails",
    folder: "2",
    images: [
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "05.jpg",
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "05.jpg",
      "01.jpg",
      "02.jpg",
    ],
    alt: "Family photo",
  },
  {
    trackId: "trackDur",
    folder: "madr",
    images: [
      "31.jpg",
      "32.jpg",
      "33.jpg",
      "34.jpg",
      "35.jpg",
      "31.jpg",
      "32.jpg",
      "33.jpg",
      "34.jpg",
      "35.jpg",
      "31.jpg",
      "32.jpg",
    ],
    alt: "Family photo",
    red: true,
  },
  {
    trackId: "trackBuy",
    folder: "items",
    images: [
      "21.jpg",
      "22.jpg",
      "23.jpg",
      "24.jpg",
      "21.jpg",
      "22.jpg",
      "23.jpg",
      "24.jpg",
      "21.jpg",
      "22.jpg",
      "23.jpg",
      "24.jpg",
    ],
    alt: "Gift item",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  FAMILY_SECTIONS.forEach((section) => {
    const track = document.getElementById(section.trackId);
    if (!track) return;

    const baseCount = 6;

    track.innerHTML = section.images
      .map((image, index) => {
        const isDecorative = index >= baseCount;
        const borderClass = section.red ? "border-pop-red" : "border-ink";
        const altText = isDecorative ? "" : section.alt;
        const ariaAttr = isDecorative ? ' aria-hidden="true"' : "";
        return `<div class="family-card relative w-[130px] h-[130px] md:w-[180px] md:h-[180px] bg-slate-200 border-[3px] ${borderClass} rounded-lg shadow-blockMd overflow-hidden shrink-0 transition-all duration-200 flex items-center justify-center cursor-pointer hover:-translate-y-2 hover:scale-105 hover:shadow-blockHover"${ariaAttr}>
          <span class="absolute font-bold text-slate-400 z-0">PHOTO</span>
          <img src="images/${section.folder}/${image}" alt="${altText}" class="relative z-[1] w-full h-full object-cover pointer-events-none" />
        </div>`;
      })
      .join("");
  });
});
