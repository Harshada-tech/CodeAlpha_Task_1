let images = document.querySelectorAll(".gallery img");
let index = 0;

function openLightbox(img) {
  index = [...images].indexOf(img);
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = img.src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

function nextImg() {
  index = (index + 1) % images.length;
  document.getElementById("lightbox-img").src = images[index].src;
}

function prevImg() {
  index = (index - 1 + images.length) % images.length;
  document.getElementById("lightbox-img").src = images[index].src;
}

function filterImages(category) {
  images.forEach(img => {
    if (category === "all" || img.classList.contains(category)) {
      img.style.display = "block";
      img.style.opacity = "1";
    } else {
      img.style.display = "none";
    }
  });
}

