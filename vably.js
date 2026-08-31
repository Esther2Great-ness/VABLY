document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    const hidePreloader = () => {
      preloader.classList.add("is-hidden");
      window.setTimeout(() => preloader.remove(), 500);
    };

    if (document.readyState === "complete") {
      hidePreloader();
    } else {
      window.addEventListener("load", hidePreloader, { once: true });
    }
  }

  const menuButton = document.querySelector(".mobile-menu-btn, .menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const responsiveNav = document.querySelector(".responsive-nav");
  const menu = mobileNav || responsiveNav;

  if (menuButton && menu) {
    menuButton.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("active");
      menuButton.classList.toggle("active", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
      );
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("active");
        menuButton.classList.remove("active");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

    window.addEventListener('load', () => {

    const preloader = document.getElementById('preloader');

    if (!preloader) return;

    setTimeout(() => {

      preloader.classList.add('is-hidden');

      setTimeout(() => {
        preloader.remove();
      }, 800);

    }, 1200);

  });

  /* =====================================================
     SCROLL REVEAL
  ===================================================== */

  const scrollElements = document.querySelectorAll(".scroll-animate");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px 120px 0px",
        threshold: 0.05,
      },
    );

    scrollElements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    scrollElements.forEach((element) => {
      element.classList.add("show");
    });
  }

  /* =====================================================
     WHY VABLY CAROUSEL
  ===================================================== */

  const reasons = document.querySelector(".reasons");
  const reasonItems = document.querySelectorAll(".reason");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  let currentReason = 0;

  function updateCarousel() {
    if (!reasons || reasonItems.length === 0) return;

    const offset = -currentReason * 100;

    reasons.style.transform = `translateX(${offset}%)`;
  }

  if (
    reasons &&
    reasonItems.length > 0 &&
    nextBtn &&
    prevBtn
  ) {
    nextBtn.addEventListener("click", () => {
      currentReason =
        (currentReason + 1) % reasonItems.length;

      updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
      currentReason =
        (currentReason - 1 + reasonItems.length) %
        reasonItems.length;

      updateCarousel();
    });

    setInterval(() => {
      currentReason =
        (currentReason + 1) % reasonItems.length;

      updateCarousel();
    }, 5000);
  }

  /* =====================================================
     TESTIMONIAL SLIDER
  ===================================================== */

  const testimonialCards =
    document.querySelectorAll(".testimonial-card");

  const testimonialDots =
    document.querySelectorAll(".dot");

  let currentTestimonial = 0;

  function showTestimonial(index) {
    if (testimonialCards.length === 0) return;

    testimonialCards.forEach((card, i) => {
      card.classList.toggle(
        "active",
        i === index
      );
    });

    testimonialDots.forEach((dot, i) => {
      dot.classList.toggle(
        "active",
        i === index
      );
    });
  }

  if (testimonialCards.length > 0) {
    showTestimonial(0);

    setInterval(() => {
      currentTestimonial =
        (currentTestimonial + 1) %
        testimonialCards.length;

      showTestimonial(currentTestimonial);
    }, 5000);
  }

  testimonialDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentTestimonial = index;
      showTestimonial(currentTestimonial);
    });
  });

  /* =====================================================
     DARK / LIGHT MODE
  ===================================================== */

  const root = document.documentElement;
  const themeButtons = document.querySelectorAll(".theme-toggle");

  const savedTheme =
    localStorage.getItem("vably-theme");

  /* Apply saved theme */

  if (savedTheme === "dark") {
    root.setAttribute("data-theme", "dark");
  } else {
    root.removeAttribute("data-theme");
  }

  /* Toggle theme */

  function updateThemeControls(isDark) {
    themeButtons.forEach((button) => {
      button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode",
      );
    });
  }

  updateThemeControls(savedTheme === "dark");

  themeButtons.forEach((themeButton) => {
    themeButton.addEventListener("click", () => {
      const isDark =
        root.getAttribute("data-theme") === "dark";

      if (isDark) {
        root.removeAttribute("data-theme");

        localStorage.setItem(
          "vably-theme",
          "light",
        );
        updateThemeControls(false);
      } else {
        root.setAttribute(
          "data-theme",
          "dark",
        );

        localStorage.setItem(
          "vably-theme",
          "dark",
        );
        updateThemeControls(true);
      }
    });
  });

});
