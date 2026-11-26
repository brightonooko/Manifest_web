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
