// Lightweight expand / collapse behavior for project cards.
// Duplicate project cards in index.html and this script will keep working.
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll("[data-project-card]");
  const memoryCards = document.querySelectorAll("[data-memory-card]");
  const sections = document.querySelectorAll("[data-section]");
  const navLinks = document.querySelectorAll(".side-nav-link");
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImage = lightbox?.querySelector(".lightbox-image");
  const lightboxClose = lightbox?.querySelector(".lightbox-close");
  const lightboxDismissTargets = lightbox?.querySelectorAll("[data-lightbox-close]");
  const lightboxTriggers = document.querySelectorAll("[data-lightbox-image]");

  cards.forEach((card) => {
    const toggle = card.querySelector(".project-toggle");

    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const isOpen = card.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  });

  memoryCards.forEach((card) => {
    const image = card.querySelector(".memory-image");
    const dots = Array.from(card.querySelectorAll(".memory-dot"));
    const prev = card.querySelector(".memory-arrow--prev");
    const next = card.querySelector(".memory-arrow--next");

    if (!image || dots.length === 0) return;

    let activeIndex = Math.max(
      0,
      dots.findIndex((dot) => dot.classList.contains("is-active"))
    );

    const setActiveMemoryImage = (index) => {
      activeIndex = (index + dots.length) % dots.length;

      dots.forEach((dot, dotIndex) => {
        const isActive = dotIndex === activeIndex;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-pressed", String(isActive));
      });

      image.src = dots[activeIndex].dataset.src || "";
      image.alt = dots[activeIndex].dataset.alt || "";
    };

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => setActiveMemoryImage(index));
    });

    prev?.addEventListener("click", () => setActiveMemoryImage(activeIndex - 1));
    next?.addEventListener("click", () => setActiveMemoryImage(activeIndex + 1));

    setActiveMemoryImage(activeIndex);
  });

  const closeLightbox = () => {
    if (!lightbox || !lightboxImage) return;
    lightbox.hidden = true;
    lightboxImage.src = "";
    lightboxImage.alt = "";
    document.body.style.overflow = "";
  };

  const openLightbox = (img) => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = img.getAttribute("src") || "";
    lightboxImage.alt = img.getAttribute("alt") || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  lightboxTriggers.forEach((img) => {
    img.addEventListener("click", () => openLightbox(img));
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxDismissTargets?.forEach((target) => {
    target.addEventListener("click", closeLightbox);
  });

  lightboxImage?.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  if (!sections.length || !navLinks.length) return;

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleEntries.length) {
        setActiveLink(visibleEntries[0].target.id);
      }
    },
    {
      rootMargin: "-20% 0px -55% 0px",
      threshold: [0.2, 0.35, 0.6],
    }
  );

  sections.forEach((section) => observer.observe(section));
});
