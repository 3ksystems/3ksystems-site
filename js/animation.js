function initFadeup() {
  const targets = document.querySelectorAll(".fadeup");

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }

    });

  }, {
    threshold: 0.05,
    rootMargin: "0px"
  });

  targets.forEach((target) => {

    const rect = target.getBoundingClientRect();

    if (rect.top < window.innerHeight) {
      target.classList.add("show");
    }

    observer.observe(target);

  });
}

document.addEventListener(
  "DOMContentLoaded",
  initFadeup
);

window.addEventListener(
  "pageshow",
  initFadeup
);