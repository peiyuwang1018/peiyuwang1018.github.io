// Lightweight expand / collapse behavior for project cards.
// Duplicate project cards in index.html and this script will keep working.
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll("[data-project-card]");
  const stageSections = Array.from(document.querySelectorAll("[data-stage-section]"));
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

  const initStageSection = (section) => {
    const stageStrip = section.querySelector("[data-stage-strip]");
    const stageButtons = Array.from(section.querySelectorAll("[data-stage-target]"));
    const detailStage = section.querySelector("[data-stage-detail]");
    const detailPanels = Array.from(section.querySelectorAll("[data-stage-panel]"));

    if (!stageStrip || !detailStage || !stageButtons.length || !detailPanels.length) return;

    const autoDelay = 8000;
    const switchDuration = 250;
    let autoTimer = null;
    let progressRaf = null;
    let progressStart = 0;
    let remainingTime = autoDelay;
    let isHovered = false;
    let isVisible = true;

    const isPaused = () => isHovered || !isVisible || document.hidden;
    const activeButton = () => stageButtons.find((button) => button.classList.contains("is-active"));
    const sectionInViewport = () => {
      const rect = section.getBoundingClientRect();
      return rect.bottom > 80 && rect.top < window.innerHeight - 80;
    };

    const stopProgress = () => {
      if (progressRaf) {
        cancelAnimationFrame(progressRaf);
        progressRaf = null;
      }
    };

    const startProgress = () => {
      stopProgress();
      const currentButton = activeButton();
      if (!currentButton) return;
      progressStart = performance.now();

      const tick = (now) => {
        const currentActive = activeButton();
        if (!currentActive) return;

        const elapsed = now - progressStart;
        const remainingRatio = Math.max(0, remainingTime / autoDelay - elapsed / autoDelay);
        currentActive.style.setProperty("--stage-progress", String(remainingRatio));

        if (remainingRatio > 0 && !isPaused()) {
          progressRaf = requestAnimationFrame(tick);
        }
      };

      progressRaf = requestAnimationFrame(tick);
    };

    const clearAutoTimer = () => {
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
      stopProgress();
    };

    const pauseAutoTimer = () => {
      clearAutoTimer();
      const elapsed = performance.now() - progressStart;
      if (progressStart) {
        remainingTime = Math.max(0, remainingTime - elapsed);
      }
    };

    const scheduleAutoTimer = () => {
      clearAutoTimer();
      if (isPaused()) return;
      startProgress();
      autoTimer = window.setTimeout(() => {
        advanceStage();
      }, remainingTime);
    };

    const setActivePanel = (targetId) => {
      stageButtons.forEach((button) => {
        const isActive = button.dataset.stageTarget === targetId;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-selected", String(isActive));
        button.style.setProperty("--stage-progress", isActive ? "1" : "0");
      });

      detailPanels.forEach((panel) => {
        const isActive = panel.id === targetId;
        panel.classList.toggle("is-active", isActive);
        panel.hidden = !isActive;
        if (!isActive) {
          closeProjectCard(panel);
        }
      });

      remainingTime = autoDelay;
    };

    const switchPanel = (targetId, options = {}) => {
      const { animate = true, userInitiated = true } = options;
      const targetButton = stageButtons.find((button) => button.dataset.stageTarget === targetId);

      if (!targetId || !targetButton || targetButton.classList.contains("is-active")) {
        if (userInitiated) {
          remainingTime = autoDelay;
          scheduleAutoTimer();
        }
        return;
      }

      clearAutoTimer();

      if (!animate) {
        setActivePanel(targetId);
        scheduleAutoTimer();
        return;
      }

      detailStage.classList.add("is-switching");

      window.setTimeout(() => {
        setActivePanel(targetId);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            detailStage.classList.remove("is-switching");
          });
        });
        scheduleAutoTimer();
      }, switchDuration);
    };

    const advanceStage = () => {
      const currentIndex = Math.max(
        0,
        stageButtons.findIndex((button) => button.classList.contains("is-active"))
      );
      const nextButton = stageButtons[(currentIndex + 1) % stageButtons.length];
      const nextTarget = nextButton?.dataset.stageTarget;
      if (nextTarget) {
        switchPanel(nextTarget, { animate: true, userInitiated: false });
      }
    };

    stageButtons.forEach((button) => {
      button.addEventListener("click", () => {
        switchPanel(button.dataset.stageTarget, { animate: true, userInitiated: true });
      });
    });

    section.addEventListener("mouseenter", () => {
      isHovered = true;
      pauseAutoTimer();
    });

    section.addEventListener("mouseleave", () => {
      isHovered = false;
      scheduleAutoTimer();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        pauseAutoTimer();
      } else {
        scheduleAutoTimer();
      }
    });

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting && entry.intersectionRatio > 0.2;
          if (isVisible) {
            scheduleAutoTimer();
          } else {
            pauseAutoTimer();
          }
        },
        { threshold: [0, 0.2, 0.5] }
      );
      observer.observe(section);
    }

    setActivePanel(activeButton()?.dataset.stageTarget || stageButtons[0]?.dataset.stageTarget || "");
    scheduleAutoTimer();
  };

  stageSections.forEach(initStageSection);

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


  // Featured-project media carousel: manual only (arrows, dots, keys, swipe).
  document.querySelectorAll("[data-feature-carousel]").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll(".fc-slide"));
    const dotsBox = carousel.querySelector(".fc-dots");
    const count = carousel.querySelector(".fc-count");
    if (!slides.length) return;
    let index = Math.max(0, slides.findIndex((slide) => slide.classList.contains("is-active")));

    const dots = slides.map((slide, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "fc-dot";
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Slide ${i + 1}`);
      dot.addEventListener("click", () => show(i));
      dotsBox?.appendChild(dot);
      return dot;
    });

    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        if (!active) slide.querySelectorAll("video").forEach((video) => video.pause());
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === index);
        dot.setAttribute("aria-selected", String(i === index));
      });
      if (count) count.textContent = `${index + 1} / ${slides.length}`;
    }

    carousel.querySelector(".fc-arrow--prev")?.addEventListener("click", () => show(index - 1));
    carousel.querySelector(".fc-arrow--next")?.addEventListener("click", () => show(index + 1));

    carousel.tabIndex = -1;
    carousel.addEventListener("keydown", (event) => {
      if (event.target.tagName === "VIDEO") return;
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    });

    let startX = null;
    carousel.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch") startX = event.clientX;
    });
    carousel.addEventListener("pointerup", (event) => {
      if (startX === null) return;
      const dx = event.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
    });

    show(index);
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

  // The active link follows the last section whose top has passed 35% of the
  // viewport height. This also works for sections taller than the screen.
  const sectionList = Array.from(sections);
  let navTicking = false;
  const updateActiveLink = () => {
    navTicking = false;
    const line = window.innerHeight * 0.35;
    let current = sectionList[0];
    sectionList.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) current = section;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sectionList[sectionList.length - 1];
    }
    if (current) setActiveLink(current.id);
  };
  window.addEventListener("scroll", () => {
    if (!navTicking) {
      navTicking = true;
      requestAnimationFrame(updateActiveLink);
    }
  }, { passive: true });
  window.addEventListener("resize", updateActiveLink);
  updateActiveLink();
});
