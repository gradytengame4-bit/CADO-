document.addEventListener("DOMContentLoaded", function () {
  var menuToggle = document.querySelector(".menu-toggle");
  var siteNav = document.querySelector(".site-nav");
  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  var anneeEl = document.getElementById("annee");
  if (anneeEl) {
    anneeEl.textContent = String(new Date().getFullYear());
  }

  var stats = document.querySelectorAll(".stat-number");
  stats.forEach(function (el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    var current = 0;
    var step = Math.max(1, Math.ceil(target / 30));

    var timer = setInterval(function () {
      current += step;
      if (current >= target) {
        el.textContent = String(target);
        clearInterval(timer);
      } else {
        el.textContent = String(current);
      }
    }, 30);
  });
});

// 1. Récupérer toutes les images du slider
// SLIDER DE LA PAGE ACCUEIL

const images = document.querySelectorAll(".hero-media img");

if (images.length > 1) {
  let index = 0;

  function changerImage() {
    images[index].classList.remove("active");

    index++;

    if (index >= images.length) {
      index = 0;
    }

    images[index].classList.add("active");
  }

  setInterval(changerImage, 5000);
} else if (images.length === 1) {
  images[0].classList.add("active");
}
/// AGRANDISSEMENT DES PHOTOS

const photos = document.querySelectorAll(".galerie-photo");
const lightbox = document.querySelector(".galerie-lightbox");
const lightboxImage = lightbox.querySelector("img");

const fermer = document.querySelector(".lightbox-close");
const precedent = document.querySelector(".lightbox-prev");
const suivant = document.querySelector(".lightbox-next");

let photoActuelle = 0;

// Ouvrir une photo
photos.forEach((photo, index) => {
  photo.addEventListener("click", function () {
    photoActuelle = index;
    afficherGrandePhoto();
    lightbox.classList.add("active");
  });
});

// Afficher la photo sélectionnée
function afficherGrandePhoto() {
  lightboxImage.src = photos[photoActuelle].src;
  lightboxImage.alt = photos[photoActuelle].alt;
}

// Photo suivante
suivant.addEventListener("click", function () {
  photoActuelle = (photoActuelle + 1) % photos.length;
  afficherGrandePhoto();
});

// Photo précédente
precedent.addEventListener("click", function () {
  photoActuelle = (photoActuelle - 1 + photos.length) % photos.length;
  afficherGrandePhoto();
});

// Fermer
fermer.addEventListener("click", function () {
  lightbox.classList.remove("active");
});
// Défilement automatique toutes les 5 secondes
setInterval(function () {
  afficherPhoto(galerieIndex + 1);
}, 5000);
