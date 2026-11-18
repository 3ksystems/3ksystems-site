const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    const counter = entry.target;
    const target = Number(counter.dataset.target);

    let count = 0;

    const step = Math.ceil(target / 50);

    const timer = setInterval(() => {

      count += step;

      if (count >= target) {
        count = target;
        clearInterval(timer);
      }

      counter.textContent = count;

    }, 25);

    observer.unobserve(counter);

  });

}, {
  threshold: 0.5
});

counters.forEach(counter => {
  observer.observe(counter);
});

const donuts = document.querySelectorAll(".donut");

const donutObserver = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (!entry.isIntersecting) return;

    const donut = entry.target;

    const counter =
      donut.querySelector(".donut-count");

    /* ▼ 割合はここだけ変更 */
    const dev = 55;
    const infra = 20;
    const ops = 15;
    const pmo = 10;

    let current = 0;

    const timer = setInterval(() => {

      current++;

      if (current >= dev) {
        current = dev;
        clearInterval(timer);
      }

      counter.textContent = current + "%";

      const infraEnd = current + infra;
      const opsEnd = infraEnd + ops;
      const pmoEnd = opsEnd + pmo;

      donut.style.background =
      `conic-gradient(
        #6a5cff 0 ${current}%,
        #9388ff ${current}% ${infraEnd}%,
        #c7c0ff ${infraEnd}% ${opsEnd}%,
        #ece9ff ${opsEnd}% ${pmoEnd}%,
        #f5f5f5 ${pmoEnd}% 100%
      )`;

    }, 18);

    donutObserver.unobserve(donut);

  });

}, {
  threshold: 0.5
});

donuts.forEach(donut => {
  donutObserver.observe(donut);
});

