(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const shell = document.querySelector(".site-shell");

  document.querySelectorAll("[data-config]").forEach((element) => {
    const path = element.dataset.config.split(".");
    const value = path.reduce((current, key) => current && current[key], config);

    if (!value) return;
    if (element.tagName === "A") element.href = value;
    if (element.dataset.configText !== "false") element.textContent = value;
  });

  document.querySelectorAll("[data-email]").forEach((element) => {
    element.href = `mailto:${config.email}`;
    element.textContent = config.email;
  });

  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  // Hero entrance
  const heroBits = [
    document.querySelector(".hero .eyebrow"),
    document.querySelector(".hero-title"),
    document.querySelector(".typing-line"),
    document.querySelector(".hero-copy"),
    document.querySelector(".hero-actions"),
    document.querySelector(".hero .terminal-card")
  ].filter(Boolean);

  heroBits.forEach((element, index) => {
    element.classList.add("reveal");
    if (index > 0) element.classList.add(`reveal-delay-${Math.min(index, 5)}`);
  });

  // Terminal line stagger
  document.querySelectorAll(".terminal-body > p").forEach((line) => {
    line.classList.add("terminal-line");
  });

  // Scroll reveal for cards / sections
  document
    .querySelectorAll(".content-card, .contact-card, .blog-card, .command-line, .section-heading, .section-intro")
    .forEach((element) => {
      if (!element.closest(".hero")) element.setAttribute("data-animate", "");
    });

  if (shell) {
    requestAnimationFrame(() => {
      shell.classList.add("is-ready");
    });
  }

  const animated = document.querySelectorAll("[data-animate]");
  if (animated.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      animated.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
      );

      animated.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      });
    }
  }

  const typingTarget = document.querySelector("[data-typing]");
  if (!typingTarget) return;

  if (reduceMotion) {
    typingTarget.textContent = "Penetration Tester | CS Student";
    return;
  }

  const phrases = [
    "Penetration Tester",
    "Computer Science Student",
    "Security Researcher",
    "Always learning. Always testing."
  ];
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function type() {
    const phrase = phrases[phraseIndex];
    characterIndex += deleting ? -1 : 1;
    typingTarget.textContent = phrase.slice(0, characterIndex);

    let delay = deleting ? 42 : 72;
    if (!deleting && characterIndex === phrase.length) {
      deleting = true;
      delay = 1200;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 260;
    }

    window.setTimeout(type, delay);
  }

  window.setTimeout(type, 350);
})();
