// Lightweight expand / collapse behavior for project cards.
// Duplicate project cards in index.html and this script will keep working.
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll("[data-project-card]");
  const buildCarousel = document.querySelector("[data-build-carousel]");
  const memoryCards = document.querySelectorAll("[data-memory-card]");
  const sections = document.querySelectorAll("[data-section]");
  const navLinks = document.querySelectorAll(".side-nav-link");
  const lightbox = document.getElementById("image-lightbox");
  const lightboxImage = lightbox?.querySelector(".lightbox-image");
  const lightboxClose = lightbox?.querySelector(".lightbox-close");
  const lightboxDismissTargets = lightbox?.querySelectorAll("[data-lightbox-close]");
  const lightboxTriggers = document.querySelectorAll("[data-lightbox-image]");

  const closeProjectCard = (card) => {
    const toggle = card.querySelector(".project-toggle");
    card.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
  };

  cards.forEach((card) => {
    const toggle = card.querySelector(".project-toggle");

    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const willOpen = !card.classList.contains("is-open");

      cards.forEach((otherCard) => {
        if (otherCard !== card) {
          closeProjectCard(otherCard);
        }
      });

      if (willOpen) {
        card.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      } else {
        closeProjectCard(card);
      }
    });
  });

  if (buildCarousel) {
    const buildCards = Array.from(buildCarousel.querySelectorAll("[data-build-card]"));
    const prevButton = buildCarousel.querySelector(".build-carousel-arrow--prev");
    const nextButton = buildCarousel.querySelector(".build-carousel-arrow--next");
    const viewport = buildCarousel.querySelector(".build-carousel-viewport");
    const track = buildCarousel.querySelector(".build-carousel-track");
    const dotsContainer = buildCarousel.querySelector(".build-carousel-dots");

    let activeIndex = 0;
    let isAnimating = false;
    let baseOffset = 0;
    let stepOffset = 0;
    buildCarousel.classList.add("is-ready");

    const dots = buildCards.map((_, index) => {
      if (!dotsContainer) return null;
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "build-carousel-dot";
      dot.setAttribute("aria-label", `Show exploration ${index + 1}`);
      dot.addEventListener("click", () => {
        if (isAnimating || index === activeIndex) return;
        activeIndex = index;
        applyBuildCarouselLayout();
      });
      dotsContainer.appendChild(dot);
      return dot;
    });

    const setVisibleCards = (options = {}) => {
      const { animatingDirection = 0 } = options;

      buildCards.forEach((card) => {
        card.classList.remove("is-visible", "is-peek-prev", "is-primary", "is-secondary", "is-peek-next");
        card.style.order = "";
      });

      const isCompact = buildCarousel.classList.contains("is-compact");

      if (isCompact) {
        const card = buildCards[activeIndex];
        card.classList.add("is-visible", "is-primary");
        card.style.order = "1";
      } else {
        const visibleIndices =
          animatingDirection > 0
            ? [
                (activeIndex - 1 + buildCards.length) % buildCards.length,
                activeIndex,
                (activeIndex + 1) % buildCards.length,
                (activeIndex + 2) % buildCards.length,
                (activeIndex + 3) % buildCards.length,
              ]
            : animatingDirection < 0
              ? [
                  (activeIndex - 2 + buildCards.length) % buildCards.length,
                  (activeIndex - 1 + buildCards.length) % buildCards.length,
                  activeIndex,
                  (activeIndex + 1) % buildCards.length,
                  (activeIndex + 2) % buildCards.length,
                ]
              : [
                  (activeIndex - 1 + buildCards.length) % buildCards.length,
                  activeIndex,
                  (activeIndex + 1) % buildCards.length,
                  (activeIndex + 2) % buildCards.length,
                ];

        const visibleClasses =
          animatingDirection > 0
            ? ["is-peek-prev", "is-primary", "is-secondary", "is-peek-next", "is-peek-next"]
            : animatingDirection < 0
              ? ["is-peek-prev", "is-peek-prev", "is-primary", "is-secondary", "is-peek-next"]
              : ["is-peek-prev", "is-primary", "is-secondary", "is-peek-next"];

        visibleIndices.forEach((cardIndex, orderIndex) => {
          const card = buildCards[cardIndex];
          card.classList.add("is-visible", visibleClasses[orderIndex]);
          card.style.order = String(orderIndex + 1);
        });
      }

      dots.forEach((dot, index) => {
        if (!dot) return;
        const isActive = index === activeIndex;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-pressed", String(isActive));
      });
    };

    const setTrackPosition = (offset, animate = false) => {
      if (!track) return;
      track.style.transition = animate ? "transform 280ms ease" : "none";
      track.style.transform = `translateX(${offset}px)`;
    };

    const applyBuildCarouselLayout = () => {
      if (!viewport || !track || !buildCards.length) return;

      const isCompact = window.matchMedia("(max-width: 900px)").matches;
      const gap = 16;
      const viewportWidth = viewport.clientWidth || 0;
      buildCarousel.classList.toggle("is-compact", isCompact);
      const cardWidth = isCompact
        ? Math.max(260, viewportWidth)
        : Math.max(292, Math.min(372, (viewportWidth - gap * 3) / 2.4));

      buildCarousel.style.setProperty("--build-card-width", `${cardWidth}px`);
      baseOffset = isCompact ? 0 : -(cardWidth * 0.75);
      stepOffset = cardWidth + gap;
      setVisibleCards();
      setTrackPosition(baseOffset, false);
    };

    const slideBuildCarousel = (direction) => {
      if (isAnimating || !track || !buildCards.length) return;

      const isCompact = buildCarousel.classList.contains("is-compact");
      const distance = stepOffset;
      const startOffset =
        !isCompact && direction < 0 ? baseOffset - distance : baseOffset;
      const targetOffset =
        !isCompact && direction < 0 ? baseOffset : baseOffset - direction * distance;

      isAnimating = true;
      if (!isCompact) {
        setVisibleCards({ animatingDirection: direction });
        setTrackPosition(startOffset, false);
        // Force layout so the browser applies the pre-animation arrangement
        void track.offsetWidth;
      } else {
        setTrackPosition(startOffset, false);
      }
      setTrackPosition(targetOffset, true);

      const handleTransitionEnd = () => {
        track.removeEventListener("transitionend", handleTransitionEnd);
        activeIndex = (activeIndex + direction + buildCards.length) % buildCards.length;
        setVisibleCards();
        setTrackPosition(baseOffset, false);
        isAnimating = false;
      };

      track.addEventListener("transitionend", handleTransitionEnd, { once: true });
    };

    prevButton?.addEventListener("click", () => {
      slideBuildCarousel(-1);
    });

    nextButton?.addEventListener("click", () => {
      slideBuildCarousel(1);
    });

    window.addEventListener("resize", applyBuildCarouselLayout);
    applyBuildCarouselLayout();
  }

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

  navLinks.forEach((link) => {
    if (link.getAttribute("href") !== "#intro") return;

    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  });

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
