// Logika utama navigasi responsif, tema Light/Dark, & komponen interaktif halaman
document.addEventListener("DOMContentLoaded", () => {
  // Light & Dark Mode Toggle
  const themeToggle = document.getElementById("themeToggle");
  const rootEl = document.documentElement;

  const applyTheme = (theme) => {
    rootEl.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("pkl-theme", theme);
    } catch (_) {
      // Abaikan jika penyimpanan lokal dibatasi
    }
    if (themeToggle) {
      const isLight = theme === "light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Aktifkan mode gelap" : "Aktifkan mode terang"
      );
    }
  };

  const savedTheme = (() => {
    try {
      return localStorage.getItem("pkl-theme");
    } catch (_) {
      return null;
    }
  })();
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    let themeAnimTimer = null;
    themeToggle.addEventListener("click", () => {
      const current = rootEl.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";

      rootEl.classList.add("theme-transitioning");
      themeToggle.classList.add("is-switching");
      applyTheme(next);

      window.clearTimeout(themeAnimTimer);
      themeAnimTimer = window.setTimeout(() => {
        rootEl.classList.remove("theme-transitioning");
        themeToggle.classList.remove("is-switching");
      }, 450);
    });
  }

  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Tutup menu mobile saat salah satu tautan diklik
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Galeri Perusahaan (1 foto utama + 3 thumbnail, auto-ganti 3 detik dengan animasi crossfade)
  const galleryMainFrame = document.getElementById("galleryMainFrame");
  const gallerySlideA = document.getElementById("gallerySlideA");
  const gallerySlideB = document.getElementById("gallerySlideB");
  const galleryMainPlaceholder = document.getElementById("galleryMainPlaceholder");
  const galleryPlaceholderTitle = document.getElementById("galleryPlaceholderTitle");
  const galleryPlaceholderPath = document.getElementById("galleryPlaceholderPath");
  const galleryThumbs = Array.from(document.querySelectorAll(".gallery-thumb"));

  if (galleryMainFrame && gallerySlideA && gallerySlideB && galleryMainPlaceholder && galleryThumbs.length > 0) {
    const slides = [gallerySlideA, gallerySlideB];
    let activeSlideIdx = 0;
    let activeThumbIdx = 0;
    let galleryTimer = null;

    const showMainPlaceholder = () => {
      slides.forEach((s) => s.classList.add("is-hidden"));
      galleryMainPlaceholder.classList.remove("is-hidden");
      galleryMainFrame.classList.remove("has-image");
    };

    const showMainImage = () => {
      slides.forEach((s) => s.classList.remove("is-hidden"));
      galleryMainPlaceholder.classList.add("is-hidden");
      galleryMainFrame.classList.add("has-image");
    };

    if (gallerySlideA.complete && gallerySlideA.naturalWidth === 0) {
      showMainPlaceholder();
    } else {
      gallerySlideA.addEventListener("load", showMainImage, { once: true });
      gallerySlideA.addEventListener("error", showMainPlaceholder, { once: true });
    }

    galleryThumbs.forEach((thumb) => {
      const thumbImg = thumb.querySelector(".gallery-thumb-img");
      const thumbFallback = thumb.querySelector(".gallery-thumb-fallback");

      if (thumbImg && thumbFallback) {
        const showThumbFallback = () => {
          thumbImg.classList.add("is-hidden");
          thumbFallback.classList.remove("is-hidden");
        };

        const showThumbImg = () => {
          thumbImg.classList.remove("is-hidden");
          thumbFallback.classList.add("is-hidden");
        };

        thumbImg.addEventListener("load", showThumbImg);
        thumbImg.addEventListener("error", showThumbFallback);

        if (thumbImg.complete) {
          if (thumbImg.naturalWidth > 0) {
            showThumbImg();
          } else {
            showThumbFallback();
          }
        }
      }
    });

    const goToSlide = (targetIdx) => {
      if (targetIdx === activeThumbIdx) return;
      const thumb = galleryThumbs[targetIdx];
      if (!thumb) return;

      activeThumbIdx = targetIdx;
      const src = thumb.dataset.src || "";
      const alt = thumb.dataset.alt || "Foto Perusahaan";
      const title = thumb.dataset.title || "Foto Perusahaan";

      galleryThumbs.forEach((btn, idx) => {
        const isSelected = idx === targetIdx;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      if (galleryPlaceholderTitle) galleryPlaceholderTitle.textContent = title;
      if (galleryPlaceholderPath) galleryPlaceholderPath.textContent = src;

      const currentSlide = slides[activeSlideIdx];
      const nextSlideIdx = activeSlideIdx === 0 ? 1 : 0;
      const nextSlide = slides[nextSlideIdx];

      const activateNext = () => {
        showMainImage();
        nextSlide.setAttribute("aria-hidden", "false");
        currentSlide.setAttribute("aria-hidden", "true");
        nextSlide.classList.add("is-current");
        currentSlide.classList.remove("is-current");
        activeSlideIdx = nextSlideIdx;
      };

      nextSlide.alt = alt;
      nextSlide.onload = activateNext;
      nextSlide.onerror = showMainPlaceholder;
      nextSlide.src = src;

      if (nextSlide.complete && nextSlide.naturalWidth > 0) {
        nextSlide.onload = null;
        activateNext();
      }
    };

    const startAutoSlide = () => {
      window.clearInterval(galleryTimer);
      if (document.hidden) return;
      galleryTimer = window.setInterval(() => {
        const nextIdx = (activeThumbIdx + 1) % galleryThumbs.length;
        goToSlide(nextIdx);
      }, 3000);
    };

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        window.clearInterval(galleryTimer);
      } else {
        startAutoSlide();
      }
    });

    galleryThumbs.forEach((thumb, idx) => {
      thumb.addEventListener("click", () => {
        goToSlide(idx);
        startAutoSlide();
      });
    });

    startAutoSlide();
  }

  // Fallback otomatis untuk gambar proyek (halaman Projects) jika screenshot belum dimasukkan
  document.querySelectorAll("[data-fallback-container]").forEach((container) => {
    const img = container.querySelector("[data-fallback-img]");
    const box = container.querySelector("[data-fallback-box]");

    if (!img || !box) return;

    const showBox = () => {
      img.classList.add("is-hidden");
      box.classList.remove("is-hidden");
    };

    const showImg = () => {
      img.classList.remove("is-hidden");
      box.classList.add("is-hidden");
    };

    img.addEventListener("load", showImg);
    img.addEventListener("error", showBox);

    if (img.complete) {
      if (img.naturalWidth > 0) {
        showImg();
      } else {
        showBox();
      }
    }
  });

  // Animasi halaman kosong lalu kartu & tulisan muncul perlahan (semua halaman)
  const revealSelectors = [
    ".hero-grid > div > *",
    ".profile-card",
    ".stat-card",
    ".section-header",
    ".explore-card",
    ".company-hero",
    ".company-card",
    ".section-kicker",
    ".project-showcase-card",
    ".window-mockup",
    ".project-detail-box",
    ".tool-card",
    ".timeline-card",
    ".timeline-item",
    ".closing-photo-frame",
    ".closing-title",
    ".page-shortcuts",
    ".footer",
  ];

  const revealTargets = Array.from(document.querySelectorAll(revealSelectors.join(", ")));
  const mainEl = document.querySelector("main");

  if (revealTargets.length > 0) {
    revealTargets.forEach((el) => el.classList.add("reveal-ready"));

    const revealElement = (el, delayMs) => {
      if (el.classList.contains("is-visible")) return;
      el.style.setProperty("--reveal-delay", `${delayMs}ms`);
      el.classList.add("is-visible");
      window.setTimeout(() => {
        el.style.setProperty("--reveal-delay", "0ms");
      }, delayMs + 850);
    };

    const runInitialReveal = () => {
      let visibleBatchIndex = 0;
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          const delay = Math.min(visibleBatchIndex * 90, 630);
          revealElement(el, delay);
          visibleBatchIndex += 1;
        }
      });
    };

    // Beri jeda singkat agar halaman tampak kosong sejenak lalu muncul perlahan
    window.requestAnimationFrame(() => {
      window.setTimeout(runInitialReveal, 95);
    });

    if ("IntersectionObserver" in window) {
      let scrollBatch = 0;
      let batchResetTimer = null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const delay = Math.min(scrollBatch * 85, 425);
            revealElement(entry.target, delay);
            scrollBatch += 1;
            observer.unobserve(entry.target);

            window.clearTimeout(batchResetTimer);
            batchResetTimer = window.setTimeout(() => {
              scrollBatch = 0;
            }, 140);
          });
        },
        { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
      );

      revealTargets.forEach((el) => observer.observe(el));
    } else {
      window.setTimeout(() => {
        revealTargets.forEach((el, idx) => revealElement(el, Math.min(idx * 70, 500)));
      }, 120);
    }
  }

  // Delegasi klik untuk efek ripple shortcut button & transisi pindah halaman yang halus
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("click", (event) => {
    const shortcutBtn = event.target.closest(".shortcut-btn");
    if (shortcutBtn) {
      shortcutBtn.classList.add("is-clicked");
      window.setTimeout(() => shortcutBtn.classList.remove("is-clicked"), 220);

      if (!prefersReducedMotion) {
        const rect = shortcutBtn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 1.4;
        const ripple = document.createElement("span");
        ripple.className = "shortcut-ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;

        const clientX = event.clientX || rect.left + rect.width / 2;
        const clientY = event.clientY || rect.top + rect.height / 2;
        ripple.style.left = `${clientX - rect.left - size / 2}px`;
        ripple.style.top = `${clientY - rect.top - size / 2}px`;

        shortcutBtn.appendChild(ripple);
        window.setTimeout(() => ripple.remove(), 550);
      }
    }

    if (!mainEl || prefersReducedMotion) return;
    const link = event.target.closest("a[href]");
    if (!link) return;

    const href = link.getAttribute("href") || "";
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:") ||
      link.target === "_blank" ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    mainEl.classList.add("is-leaving");
    window.setTimeout(() => {
      window.location.href = href;
    }, 210);
  });

  if (mainEl && !prefersReducedMotion) {
    window.addEventListener("pageshow", () => {
      mainEl.classList.remove("is-leaving");
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96) {
          el.classList.add("is-visible");
        }
      });
    });
  }

  // Tangani tombol placeholder jika link belum diisi (halaman Penutup & Projects)
  const attachPlaceholderLinkHandler = (btnId, noteId, message) => {
    const btn = document.getElementById(btnId);
    const note = document.getElementById(noteId);
    if (!btn) return;

    btn.addEventListener("click", (event) => {
      const href = btn.getAttribute("href") || "";
      if (href === "#" || href.trim() === "") {
        event.preventDefault();
        if (note) {
          note.textContent = message;
        }
      }
    });
  };

  attachPlaceholderLinkHandler(
    "reportShortcutBtn",
    "reportShortcutNote",
    'Link laporan belum ditambahkan — ganti href="#" di penutup.html.'
  );
  attachPlaceholderLinkHandler(
    "projectWebsiteBtn",
    "projectWebsiteNote",
    'Link website proyek belum ditambahkan — ganti href="#" di projects.html.'
  );
});
