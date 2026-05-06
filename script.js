document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");
  const heroBg = document.querySelector(".hero__bg img");
  const glowA = document.querySelector(".glow-a");
  const glowB = document.querySelector(".glow-b");

  const autoRevealSelectors = [
    ".about__grid",
    ".about-artist",
    ".manifesto__grid",
    ".portfolio__intro",
    ".project-card",
    ".gallery__intro",
    ".gallery__item",
    ".process__hero",
    ".process-card",
    ".experience__grid",
    ".studio-gallery__item",
    ".awards__grid",
    ".awards__content",
    ".awards__slider",
    ".awards__slide",
    ".investment__intro",
    ".price-card",
    ".investment__note",
    ".selection__grid",
    ".selection__card",
    ".apply__panel"
  ];

  autoRevealSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el) => {
      el.classList.add("reveal");
    });
  });

  const revealItems = document.querySelectorAll(".reveal");

  const handleHeader = () => {
    if (!header) return;

    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 0.08}s`;
    observer.observe(item);
  });

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      menuToggle.classList.toggle("active");
      mobileMenu.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        mobileMenu.classList.remove("active");
        document.body.classList.remove("menu-open");
      });
    });
  }

  const handleParallax = () => {
    if (!heroBg) return;

    const scrollY = window.scrollY;
    const move = Math.min(scrollY * 0.08, 40);
    heroBg.style.transform = `scale(1.06) translateY(${move}px)`;
  };

  if (window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;

      if (glowA) {
        glowA.style.transform = `translate(${x * 40}px, ${y * 30}px)`;
      }

      if (glowB) {
        glowB.style.transform = `translate(${-x * 30}px, ${-y * 20}px)`;
      }
    });
  }

  /* AWARDS CAROUSEL */
  const awardsSlider = document.querySelector(".awards__slider");
  const awardsTrack = document.querySelector(".awards__track");
  const awardsSlides = document.querySelectorAll(".awards__slide");
  const awardsPrev = document.querySelector(".awards__btn--prev");
  const awardsNext = document.querySelector(".awards__btn--next");
  const awardsDotsContainer = document.querySelector(".awards__dots");

  let currentAwardSlide = 0;
  let awardsAutoplay = null;

  const createAwardsDots = () => {
    if (!awardsDotsContainer || awardsSlides.length === 0) return;

    awardsDotsContainer.innerHTML = "";

    awardsSlides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.classList.add("awards__dot");
      dot.setAttribute("type", "button");
      dot.setAttribute("aria-label", `Ver premio ${index + 1}`);

      if (index === 0) {
        dot.classList.add("active");
      }

      dot.addEventListener("click", () => {
        goToAwardSlide(index);
        restartAwardsAutoplay();
      });

      awardsDotsContainer.appendChild(dot);
    });
  };

  const updateAwardsDots = () => {
    if (!awardsDotsContainer) return;

    const dots = awardsDotsContainer.querySelectorAll(".awards__dot");

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentAwardSlide);
    });
  };

  const goToAwardSlide = (index) => {
    if (!awardsTrack || awardsSlides.length === 0) return;

    currentAwardSlide = (index + awardsSlides.length) % awardsSlides.length;
    awardsTrack.style.transform = `translateX(-${currentAwardSlide * 100}%)`;

    updateAwardsDots();
  };

  const nextAwardSlide = () => {
    goToAwardSlide(currentAwardSlide + 1);
  };

  const prevAwardSlide = () => {
    goToAwardSlide(currentAwardSlide - 1);
  };

  const startAwardsAutoplay = () => {
    if (awardsSlides.length <= 1) return;

    stopAwardsAutoplay();

    awardsAutoplay = setInterval(() => {
      nextAwardSlide();
    }, 5000);
  };

  const stopAwardsAutoplay = () => {
    if (awardsAutoplay) {
      clearInterval(awardsAutoplay);
      awardsAutoplay = null;
    }
  };

  const restartAwardsAutoplay = () => {
    stopAwardsAutoplay();
    startAwardsAutoplay();
  };

  if (awardsSlider && awardsTrack && awardsSlides.length > 0) {
    createAwardsDots();
    goToAwardSlide(0);
    startAwardsAutoplay();

    if (awardsNext) {
      awardsNext.addEventListener("click", () => {
        nextAwardSlide();
        restartAwardsAutoplay();
      });
    }

    if (awardsPrev) {
      awardsPrev.addEventListener("click", () => {
        prevAwardSlide();
        restartAwardsAutoplay();
      });
    }

    awardsSlider.addEventListener("mouseenter", stopAwardsAutoplay);
    awardsSlider.addEventListener("mouseleave", startAwardsAutoplay);

    let touchStartX = 0;
    let touchEndX = 0;

    awardsSlider.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    awardsSlider.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;

      if (touchStartX - touchEndX > 50) {
        nextAwardSlide();
        restartAwardsAutoplay();
      }

      if (touchEndX - touchStartX > 50) {
        prevAwardSlide();
        restartAwardsAutoplay();
      }
    });
  }

  /* GALLERY SLIDER */
  const gallerySlider = document.querySelector(".gallery__slider");
  const galleryTrack = document.querySelector(".gallery__track");
  const galleryItems = document.querySelectorAll(".gallery__item");
  const galleryPrev = document.querySelector(".gallery__btn--prev");
  const galleryNext = document.querySelector(".gallery__btn--next");

  let currentGalleryIndex = 0;

  const getGalleryVisibleItems = () => {
    if (window.innerWidth <= 700) return 1;
    if (window.innerWidth <= 980) return 2;
    return 4;
  };

  const updateGallerySlider = () => {
    if (!galleryTrack || galleryItems.length === 0) return;

    const visibleItems = getGalleryVisibleItems();
    const maxIndex = Math.max(galleryItems.length - visibleItems, 0);

    if (currentGalleryIndex > maxIndex) {
      currentGalleryIndex = maxIndex;
    }

    const itemWidth = galleryItems[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 0;
    const move = currentGalleryIndex * (itemWidth + gap);

    galleryTrack.style.transform = `translateX(-${move}px)`;
  };

  const nextGallerySlide = () => {
    const visibleItems = getGalleryVisibleItems();
    const maxIndex = Math.max(galleryItems.length - visibleItems, 0);

    currentGalleryIndex = currentGalleryIndex >= maxIndex ? 0 : currentGalleryIndex + 1;
    updateGallerySlider();
  };

  const prevGallerySlide = () => {
    const visibleItems = getGalleryVisibleItems();
    const maxIndex = Math.max(galleryItems.length - visibleItems, 0);

    currentGalleryIndex = currentGalleryIndex <= 0 ? maxIndex : currentGalleryIndex - 1;
    updateGallerySlider();
  };

  if (gallerySlider && galleryTrack && galleryItems.length > 0) {
    if (galleryNext) {
      galleryNext.addEventListener("click", nextGallerySlide);
    }

    if (galleryPrev) {
      galleryPrev.addEventListener("click", prevGallerySlide);
    }

    let galleryTouchStartX = 0;
    let galleryTouchEndX = 0;

    gallerySlider.addEventListener("touchstart", (e) => {
      galleryTouchStartX = e.changedTouches[0].screenX;
    });

    gallerySlider.addEventListener("touchend", (e) => {
      galleryTouchEndX = e.changedTouches[0].screenX;

      if (galleryTouchStartX - galleryTouchEndX > 50) {
        nextGallerySlide();
      }

      if (galleryTouchEndX - galleryTouchStartX > 50) {
        prevGallerySlide();
      }
    });

    window.addEventListener("resize", updateGallerySlider);
    updateGallerySlider();
  }

  handleHeader();
  handleParallax();

  window.addEventListener("scroll", () => {
    handleHeader();
    handleParallax();
  });
});