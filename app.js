const menuButton = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");

function closeMenu() {
  if (!menuButton || !mainNav) return;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
  mainNav.classList.remove("is-open");
}

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mainNav.classList.contains("is-open")) {
      closeMenu();
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (mainNav.classList.contains("is-open") && !mainNav.contains(event.target) && !menuButton.contains(event.target)) {
      closeMenu();
    }
  });
}

const quoteCarousel = document.querySelector("#feedback-carousel");
const quoteSlides = [...document.querySelectorAll("[data-quote-slide]")];
const quoteDots = [...document.querySelectorAll("[data-quote-index]")];
const previousQuote = document.querySelector("[data-quote-previous]");
const nextQuote = document.querySelector("[data-quote-next]");

if (quoteCarousel && quoteSlides.length > 0) {
  let currentQuote = Math.max(0, quoteSlides.findIndex((slide) => !slide.hidden));

  function showQuote(index) {
    currentQuote = (index + quoteSlides.length) % quoteSlides.length;
    quoteSlides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== currentQuote;
    });
    quoteDots.forEach((dot, dotIndex) => {
      dot.setAttribute("aria-pressed", String(dotIndex === currentQuote));
    });
  }

  previousQuote?.addEventListener("click", () => showQuote(currentQuote - 1));
  nextQuote?.addEventListener("click", () => showQuote(currentQuote + 1));
  quoteDots.forEach((dot) => {
    dot.addEventListener("click", () => showQuote(Number(dot.dataset.quoteIndex)));
  });
  quoteCarousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showQuote(currentQuote - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showQuote(currentQuote + 1);
    }
  });
}

const recapGallery = document.querySelector(".recap-gallery");
const recapLightbox = document.querySelector("#recap-lightbox");

if (recapGallery && recapLightbox) {
  const recapTriggers = [...recapGallery.querySelectorAll("[data-recap-open]")];
  const recapImage = recapLightbox.querySelector("[data-recap-image]");
  const recapCaption = recapLightbox.querySelector("[data-recap-caption]");
  const recapCount = recapLightbox.querySelector("[data-recap-count]");
  const closeRecapLightbox = recapLightbox.querySelector("[data-recap-close]");
  const previousRecapImage = recapLightbox.querySelector("[data-recap-previous]");
  const nextRecapImage = recapLightbox.querySelector("[data-recap-next]");
  let currentRecapImage = 0;
  let lastRecapTrigger = null;

  function showRecapImage(index) {
    currentRecapImage = (index + recapTriggers.length) % recapTriggers.length;
    const trigger = recapTriggers[currentRecapImage];
    const sourceImage = trigger.querySelector("img");
    const caption = trigger.closest("figure")?.querySelector("figcaption");

    recapImage.src = sourceImage.src;
    recapImage.alt = sourceImage.alt;
    recapCaption.textContent = caption?.textContent.trim() || sourceImage.alt;
    recapCount.textContent = String(currentRecapImage + 1) + " / " + recapTriggers.length;
  }

  recapTriggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => {
      lastRecapTrigger = trigger;
      showRecapImage(index);
      recapLightbox.showModal();
      closeRecapLightbox.focus();
    });
  });

  previousRecapImage?.addEventListener("click", () => showRecapImage(currentRecapImage - 1));
  nextRecapImage?.addEventListener("click", () => showRecapImage(currentRecapImage + 1));
  closeRecapLightbox?.addEventListener("click", () => recapLightbox.close());

  recapLightbox.addEventListener("click", (event) => {
    if (event.target === recapLightbox) recapLightbox.close();
  });

  recapLightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showRecapImage(currentRecapImage - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showRecapImage(currentRecapImage + 1);
    }
  });

  recapLightbox.addEventListener("close", () => lastRecapTrigger?.focus());
}