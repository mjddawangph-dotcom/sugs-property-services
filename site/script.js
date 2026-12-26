"use strict";

(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /*
   * EDIT: Allowed ZIP Codes
   *
   * Current approved service-area screening list.
   * Final availability still needs confirmation for the exact address.
   */
  const ALLOWED_ZIPS = new Set([
    // Victorville
    "92392",
    "92394",
    "92395",

    // Hesperia
    "92344",
    "92345",

    // Apple Valley
    "92307",
    "92308",

    // Rancho Cucamonga
    "91701",
    "91730",
    "91737",
    "91739",

    // Additional San Bernardino County locations
    "92404",
    "92407",
    "92376",

    // Riverside County locations
    "92501",
    "92503",
    "92504",
    "92505",
    "92509",
    "92551",
    "92553",
    "92880"
  ]);

  function setStatus(element, message, state = "") {
    element.textContent = message;

    if (state) {
      element.dataset.state = state;
    } else {
      delete element.dataset.state;
    }
  }

  function initializeYear() {
    const year = document.querySelector("#year");

    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  function initializeReveals() {
    const elements = [...document.querySelectorAll("[data-reveal]")];

    if (
      reducedMotion.matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.08
    });

    elements.forEach((element) => {
      // Keep immediately visible content visible, including the hero.
      if (element.getBoundingClientRect().top < window.innerHeight) {
        return;
      }

      element.classList.add("reveal-ready");
      observer.observe(element);
    });
  }

  function initializeAreaModal() {
    const modal = document.querySelector("#area-modal");
    const form = document.querySelector("#area-form");
    const input = document.querySelector("#area-address");
    const result = document.querySelector("#area-result");
    const skipButton = document.querySelector("#skip-area");
    const closeButton = document.querySelector("#close-area");
    const openButton = document.querySelector("#open-area");
    const resultDialog = document.querySelector("#area-result-modal");
    const resultTitle = document.querySelector("#area-result-title");
    const resultDescription = document.querySelector("#area-result-description");
    const resultContinue = document.querySelector("#area-result-continue");

    if (!modal || !form || !input || !result) {
      return;
    }

    // Keep the rest of the site usable in browsers without native dialog.
    if (typeof modal.showModal !== "function") {
      openButton.hidden = true;
      return;
    }

    let previousFocus = null;
    let resultPending = false;
    const hasResultDialog = Boolean(
      resultDialog &&
        resultTitle &&
        resultDescription &&
        resultContinue &&
        typeof resultDialog.showModal === "function"
    );

    function openModal() {
      if (modal.open) {
        return;
      }

      previousFocus = document.activeElement;
      form.reset();
      input.removeAttribute("aria-invalid");
      setStatus(result, "");

      modal.showModal();
      document.body.classList.add("modal-open");

      // The visitor opened the checker on purpose; put the cursor in the field.
      input.focus({ preventScroll: true });
    }

    function closeModal() {
      if (modal.open) {
        modal.close();
      }
    }

    function showResult(status, zip) {
      const inside = status === "inside";
      const title = inside
        ? "Great news: we service your area."
        : "That ZIP isn't on our current list.";
      const description = inside
        ? `ZIP ${zip} is on our service list. Call us to confirm scheduling and your exact address.`
        : `ZIP ${zip} isn't on our current list. You can still browse, or call us to check nearby coverage.`;

      setStatus(result, "");

      // Fail open: if the result dialog is unavailable, keep the inline result.
      if (!hasResultDialog) {
        setStatus(result, description, inside ? "success" : "error");
        return;
      }

      resultTitle.textContent = title;
      resultDescription.textContent = description;
      resultDialog.dataset.state = inside ? "success" : "error";
      resultPending = true;
      closeModal();

      window.setTimeout(() => {
        resultDialog.showModal();
        document.body.classList.add("modal-open");
        resultContinue.focus({ preventScroll: true });
      }, 0);
    }

    /*
     * Require a trailing ZIP to avoid confusing a five-digit street number
     * with the destination ZIP. Supports ZIP+4 and an optional US suffix.
     * This is ZIP screening, not geocoding or address validation.
     */
    function extractZip(address) {
      const match = address.trim().match(
        /(?:^|[\s,])(\d{5})(?:-\d{4})?(?:\s*,?\s*(?:USA|US|United States))?\s*$/i
      );

      return match ? match[1] : null;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const zip = extractZip(input.value);

      if (!zip) {
        input.setAttribute("aria-invalid", "true");
        setStatus(
          result,
          "Please include a five-digit ZIP code at the end of your address, or enter just your ZIP.",
          "error"
        );
        input.focus();
        return;
      }

      input.removeAttribute("aria-invalid");
      showResult(ALLOWED_ZIPS.has(zip) ? "inside" : "outside", zip);
    });

    input.addEventListener("input", () => {
      input.removeAttribute("aria-invalid");
      setStatus(result, "");
    });

    skipButton.addEventListener("click", closeModal);
    closeButton.addEventListener("click", closeModal);
    openButton.addEventListener("click", openModal);

    // Let Escape trigger the browser's native dialog cancellation.
    modal.addEventListener("close", () => {
      // While the result dialog is opening, keep the page locked and let
      // that dialog manage focus.
      if (resultPending) {
        return;
      }

      document.body.classList.remove("modal-open");

      if (
        previousFocus instanceof HTMLElement &&
        previousFocus !== document.body &&
        previousFocus.isConnected
      ) {
        previousFocus.focus({ preventScroll: true });
      }
    });

    if (hasResultDialog) {
      resultContinue.addEventListener("click", () => {
        resultDialog.close();
      });

      resultDialog.addEventListener("close", () => {
        resultPending = false;
        document.body.classList.remove("modal-open");

        if (openButton && openButton.isConnected) {
          openButton.focus({ preventScroll: true });
        }
      });
    }
  }

  function initializeTheme() {
    const root = document.documentElement;
    const toggle = document.querySelector("#theme-toggle");

    if (!toggle) {
      return;
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const darkLocked = root.dataset.themeLock === "dark";

    function readSavedTheme() {
      try {
        const saved = localStorage.getItem("sug-theme");
        return saved === "dark" || saved === "light" ? saved : null;
      } catch (error) {
        return null;
      }
    }

    function applyTheme(theme, persist) {
      const dark = theme === "dark";
      const label = dark ? "Switch to light mode" : "Switch to dark mode";

      root.dataset.theme = theme;
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);

      if (themeColor) {
        themeColor.content = dark ? "#0f1512" : "#29483d";
      }

      if (persist) {
        try {
          localStorage.setItem("sug-theme", theme);
        } catch (error) {
          // The visual theme still changes when storage is unavailable.
        }
      }
    }

    applyTheme(darkLocked || root.dataset.theme === "dark" ? "dark" : "light", false);

    toggle.addEventListener("click", () => {
      if (darkLocked) {
        return;
      }

      const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion || typeof document.startViewTransition !== "function") {
        applyTheme(nextTheme, true);
        return;
      }

      const rect = toggle.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      root.style.setProperty("--theme-x", `${x}px`);
      root.style.setProperty("--theme-y", `${y}px`);
      root.style.setProperty("--theme-r", `${radius}px`);

      document.startViewTransition(() => {
        applyTheme(nextTheme, true);
      });
    });

    const handleSchemeChange = (event) => {
      if (darkLocked) {
        return;
      }

      if (!readSavedTheme()) {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    };

    if (typeof colorScheme.addEventListener === "function") {
      colorScheme.addEventListener("change", handleSchemeChange);
    } else if (typeof colorScheme.addListener === "function") {
      colorScheme.addListener(handleSchemeChange);
    }
  }

  function initializeMobileMenu() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector("#menu-toggle");
    const nav = document.querySelector("#site-nav");

    if (!header || !toggle || !nav) {
      return;
    }

    const mobileQuery = window.matchMedia("(max-width: 820px)");

    function setMenuOpen(open) {
      header.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }

    toggle.addEventListener("click", () => {
      const open = !header.classList.contains("menu-open");
      setMenuOpen(open);

      if (open) {
        const firstLink = nav.querySelector("a");

        if (firstLink) {
          firstLink.focus({ preventScroll: true });
        }
      } else {
        toggle.focus({ preventScroll: true });
      }
    });

    header.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);

        if (mobileQuery.matches) {
          // Let the anchor navigation finish before restoring focus.
          window.setTimeout(() => {
            if (!header.classList.contains("menu-open")) {
              toggle.focus({ preventScroll: true });
            }
          }, 0);
        }
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        header.classList.contains("menu-open")
      ) {
        setMenuOpen(false);
        toggle.focus({ preventScroll: true });
      }
    });

    document.addEventListener("click", (event) => {
      if (
        !header.classList.contains("menu-open") ||
        !(event.target instanceof Node) ||
        header.contains(event.target)
      ) {
        return;
      }

      setMenuOpen(false);
    });

    const handleMobileChange = (event) => {
      if (!event.matches) {
        setMenuOpen(false);
      }
    };

    if (typeof mobileQuery.addEventListener === "function") {
      mobileQuery.addEventListener("change", handleMobileChange);
    } else if (typeof mobileQuery.addListener === "function") {
      mobileQuery.addListener(handleMobileChange);
    }

    setMenuOpen(false);
  }

  function initializeCarousel() {
    const carousel = document.querySelector("[data-carousel]");

    if (!carousel) {
      return;
    }

    const track = carousel.querySelector(".carousel-track");
    const slides = [...track.querySelectorAll(".slide")];
    const controls = carousel.querySelector(".carousel-controls");
    const previousButton = carousel.querySelector("[data-prev]");
    const nextButton = carousel.querySelector("[data-next]");
    const dotsContainer = carousel.querySelector(".carousel-dots");
    const status = carousel.querySelector("[data-slide-status]");

    if (slides.length === 0) {
      carousel.hidden = true;
      return;
    }

    const AUTOPLAY_DELAY = 3000;
    let currentIndex = 0;
    let scrollFrame = null;
    let autoplayTimer = null;
    let isPointerInside = false;
    let isFocusInside = false;
    let isInView = typeof window.IntersectionObserver !== "function";

    slides.forEach((slide, index) => {
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", `${index + 1} of ${slides.length}`);
    });

    // Dots are generated from HTML slides; no separate image array needed.
    const dots = slides.map((slide, index) => {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
      dot.setAttribute("aria-controls", "carousel-track");

      dot.addEventListener("click", () => {
        goToSlide(index);
      });

      dotsContainer.append(dot);
      return dot;
    });

    function updateControls(index, announce = true) {
      const changed = currentIndex !== index;
      currentIndex = index;

      dots.forEach((dot, dotIndex) => {
        if (dotIndex === index) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });

      // Keep the active dot visible when a future set of slides is too wide.
      const activeDot = dots[index];
      if (activeDot) {
        const dotLeft = activeDot.offsetLeft;
        const dotRight = dotLeft + activeDot.offsetWidth;
        const visibleLeft = dotsContainer.scrollLeft;
        const visibleRight = visibleLeft + dotsContainer.clientWidth;

        if (dotLeft < visibleLeft || dotRight > visibleRight) {
          dotsContainer.scrollTo({
            left: dotLeft - (dotsContainer.clientWidth - activeDot.offsetWidth) / 2,
            behavior: reducedMotion.matches ? "auto" : "smooth"
          });
        }
      }

      if (announce && changed) {
        status.textContent = `Slide ${index + 1} of ${slides.length}`;
      }
    }

    function nearestSlideIndex() {
      const trackLeft = track.getBoundingClientRect().left;
      let closestIndex = 0;
      let closestDistance = Infinity;

      slides.forEach((slide, index) => {
        const distance = Math.abs(
          slide.getBoundingClientRect().left - trackLeft
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    }

    function wrapIndex(index) {
      return ((index % slides.length) + slides.length) % slides.length;
    }

    function canAutoplay() {
      return (
        slides.length > 1 &&
        isInView &&
        !reducedMotion.matches &&
        !document.hidden &&
        !isPointerInside &&
        !isFocusInside
      );
    }

    function stopAutoplay() {
      if (autoplayTimer !== null) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();

      if (!canAutoplay()) {
        return;
      }

      autoplayTimer = window.setInterval(() => {
        goToSlide(currentIndex + 1, {
          announce: false,
          restartAutoplay: false
        });
      }, AUTOPLAY_DELAY);
    }

    function goToSlide(index, options = {}) {
      const { announce = true, restartAutoplay = true } = options;
      const targetIndex = wrapIndex(index);
      const slide = slides[targetIndex];
      const left =
        slide.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft;

      track.scrollTo({
        left,
        behavior: reducedMotion.matches ? "auto" : "smooth"
      });

      updateControls(targetIndex, announce);

      if (restartAutoplay) {
        startAutoplay();
      }
    }

    function handleTrackScroll() {
      if (scrollFrame !== null) {
        return;
      }

      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = null;
        updateControls(nearestSlideIndex(), false);
      });
    }

    previousButton.addEventListener("click", () => {
      goToSlide(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
      goToSlide(currentIndex + 1);
    });

    track.addEventListener("scroll", handleTrackScroll, { passive: true });

    track.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToSlide(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goToSlide(currentIndex + 1);
      }
    });

    // Pause while the visitor is pointing at or focused inside the carousel,
    // then resume the 3-second rotation once they move away.
    carousel.addEventListener("pointerenter", () => {
      isPointerInside = true;
      startAutoplay();
    });

    carousel.addEventListener("pointerleave", () => {
      isPointerInside = false;
      startAutoplay();
    });

    carousel.addEventListener("focusin", () => {
      isFocusInside = true;
      startAutoplay();
    });

    carousel.addEventListener("focusout", (event) => {
      if (!carousel.contains(event.relatedTarget)) {
        isFocusInside = false;
        startAutoplay();
      }
    });

    // Do not rotate a carousel that is off screen or in a background tab.
    if (typeof window.IntersectionObserver === "function") {
      const observer = new IntersectionObserver(
        (entries) => {
          isInView = entries.some((entry) => entry.isIntersecting);
          startAutoplay();
        },
        { threshold: 0 }
      );

      observer.observe(carousel);
    }

    document.addEventListener("visibilitychange", startAutoplay);

    if (typeof reducedMotion.addEventListener === "function") {
      reducedMotion.addEventListener("change", startAutoplay);
    }

    // Controls are unnecessary when there is only one slide.
    controls.hidden = slides.length < 2;
    updateControls(0, false);
    startAutoplay();
  }

  // Reviews: one quote at a time, fading up to the next every 4 seconds.
  function initializeReviewRotator() {
    const rotator = document.querySelector("[data-review-rotator]");

    if (!rotator) {
      return;
    }

    const cards = [...rotator.querySelectorAll(".review-card")];

    if (cards.length < 2) {
      return;
    }

    const ROTATE_DELAY = 4000;
    let currentIndex = 0;
    let timer = null;
    let hasActiveCard = false;
    let isInView = typeof window.IntersectionObserver !== "function";

    function showCard(index) {
      currentIndex = ((index % cards.length) + cards.length) % cards.length;

      cards.forEach((card, cardIndex) => {
        const active = cardIndex === currentIndex;
        card.classList.toggle("is-active", active);

        if (active) {
          card.removeAttribute("aria-hidden");
        } else {
          card.setAttribute("aria-hidden", "true");
        }
      });

      hasActiveCard = true;
    }

    function canRotate() {
      return (
        isInView &&
        !reducedMotion.matches &&
        !document.hidden
      );
    }

    function stop() {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function start() {
      stop();

      if (!canRotate()) {
        return;
      }

      if (!hasActiveCard) {
        showCard(currentIndex);
      }

      timer = window.setInterval(() => {
        showCard(currentIndex + 1);
      }, ROTATE_DELAY);
    }

    function applyMotionPreference() {
      const rotate = !reducedMotion.matches;

      rotator.classList.toggle("is-rotating", rotate);

      if (!rotate) {
        stop();
        hasActiveCard = false;

        cards.forEach((card) => {
          card.classList.remove("is-active");
          card.removeAttribute("aria-hidden");
        });
      }

      start();
    }

    // Off-screen and background tabs do not rotate either.
    if (typeof window.IntersectionObserver === "function") {
      const observer = new IntersectionObserver(
        (entries) => {
          isInView = entries.some((entry) => entry.isIntersecting);
          start();
        },
        { threshold: 0.2 }
      );

      observer.observe(rotator);
    }

    document.addEventListener("visibilitychange", start);

    if (typeof reducedMotion.addEventListener === "function") {
      reducedMotion.addEventListener("change", applyMotionPreference);
    }

    applyMotionPreference();
  }

  function initializeFormspree() {
    const form = document.querySelector("#quote-form");

    if (!form || typeof window.formspree !== "function") {
      return;
    }

    const match = form.action.match(/\/f\/([^/]+)/);
    const formId = match ? match[1] : "";

    if (!formId || formId === "YOUR_FORM_ID") {
      return;
    }

    let sdkRequested = false;

    function loadFormspreeSdk() {
      if (sdkRequested) {
        return;
      }

      sdkRequested = true;

      const script = document.createElement("script");
      script.src = "https://unpkg.com/@formspree/ajax@1";
      script.async = true;
      script.addEventListener("error", () => {
        // Leave the native form action available if the CDN is unavailable.
        sdkRequested = false;
      });
      document.head.append(script);
    }

    // The quote form is below the fold. Load Formspree only when the form is
    // approaching the viewport or the visitor starts interacting with it.
    if (typeof window.IntersectionObserver === "function") {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            loadFormspreeSdk();
            observer.disconnect();
          }
        },
        { rootMargin: "600px 0px" }
      );

      observer.observe(form);
    } else {
      loadFormspreeSdk();
    }

    form.addEventListener("focusin", loadFormspreeSdk, { once: true });
    form.addEventListener("pointerdown", loadFormspreeSdk, { once: true });

    // The queue above is processed when the SDK loads.
    window.formspree("initForm", {
      formElement: "#quote-form",
      formId,
      useDefaultStyles: false
    });
  }

  function initializeServicesToggle() {
    const toggle = document.querySelector(".services-toggle");
    const grid = document.querySelector("#services-grid");

    if (!toggle || !grid) {
      return;
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";

      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.textContent = isOpen ? "Show all services" : "Show fewer services";
      grid.classList.toggle("is-open", !isOpen);
    });
  }

  initializeYear();
  initializeReveals();
  initializeTheme();
  initializeMobileMenu();
  initializeAreaModal();
  initializeCarousel();
  initializeReviewRotator();
  initializeMobileContactBar();
  initializeFormspree();
  initializeServicesToggle();

  // iOS overlays its browser toolbar on the page; pin the mobile contact bar
  // to the visible viewport bottom so it does not jump when scroll direction
  // changes. The offset changes only while the bar itself stays the same size.
  function initializeMobileContactBar() {
    const bar = document.querySelector(".mobile-contact");
    const viewport = window.visualViewport;

    if (!bar || !viewport) {
      return;
    }

    let frame = null;
    let lastOffset = "";

    function isTyping() {
      const focused = document.activeElement;

      return (
        focused &&
        (focused.tagName === "INPUT" ||
          focused.tagName === "TEXTAREA" ||
          focused.tagName === "SELECT" ||
          focused.isContentEditable)
      );
    }

    function update() {
      frame = null;

      if (isTyping()) {
        return;
      }

      // The gap between the layout viewport and the visible viewport is the
      // browser toolbar. Clamp so pinch zoom cannot throw the bar off screen.
      const rawGap =
        window.innerHeight - (viewport.offsetTop + viewport.height);
      const offset = Math.min(Math.max(rawGap, 0), 120);

      if (offset === lastOffset) {
        return;
      }

      lastOffset = offset;
      bar.style.setProperty("--mobile-contact-offset", `${Math.round(offset)}px`);
    }

    function schedule() {
      if (frame === null) {
        frame = window.requestAnimationFrame(update);
      }
    }

    viewport.addEventListener("resize", schedule);
    viewport.addEventListener("scroll", schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("orientationchange", schedule);
    document.addEventListener("focusin", schedule);
    document.addEventListener("focusout", schedule);

    update();
  }
})();
