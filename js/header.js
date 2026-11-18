function initHamburger() {

  const ham = document.querySelector(".hamburger");
  const spNav = document.querySelector(".sp-nav");

  if (!ham || !spNav) return;

  ham.addEventListener("click", () => {

    spNav.style.display =
      spNav.style.display === "block"
        ? "none"
        : "block";

  });

  document.addEventListener("click", (e) => {

    if (
      spNav.style.display === "block" &&
      !spNav.contains(e.target) &&
      !ham.contains(e.target)
    ) {
      spNav.style.display = "none";
    }

  });

  window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {
      spNav.removeAttribute("style");
    }

  });

}

window.addEventListener("load", () => {

  setTimeout(() => {
    initHamburger();
  }, 300);

});