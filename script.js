const images = [
  { src: "https://picsum.photos/600?1", category: "nature" },
  { src: "https://picsum.photos/600?2", category: "city" },
  { src: "https://picsum.photos/600?3", category: "animals" },
  { src: "https://picsum.photos/600?4", category: "nature" },
  { src: "https://picsum.photos/600?5", category: "city" },
  { src: "https://picsum.photos/600?6", category: "animals" }
];

const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

function showImages(filter = "all") {
  gallery.innerHTML = "";

  images.forEach(img => {
    if (filter !== "all" && img.category !== filter) return;

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${img.src}" alt="${img.category}" />
      <div class="tag">${img.category}</div>
    `;

    card.onclick = () => openLightbox(img.src);

    gallery.appendChild(card);
  });
}

function filterImages(category, btn) {
  document.querySelectorAll(".filters button")
    .forEach(b => b.classList.remove("active"));

  btn.classList.add("active");
  showImages(category);
}

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.add("show");
}

function closeLightbox() {
  lightbox.classList.remove("show");
}

showImages();
