// ======================
// Tabs
// ======================

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".tab-btn")
      .forEach((b) => b.classList.remove("active"));

    document
      .querySelectorAll(".salary-panel")
      .forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");

    document.getElementById(btn.dataset.target).classList.add("active");
  });
});

// ======================
// Engineer
// ======================

const unitPrice = document.getElementById("unitPrice");

if (unitPrice) {
  const priceDisplay = document.getElementById("priceDisplay");

  const salaryYear = document.getElementById("salaryYear");
  const salaryMonth = document.getElementById("salaryMonth");
  const salaryBonus = document.getElementById("salaryBonus");
  const salaryRate = document.getElementById("salaryRate");

  function updateSalary() {
    const price = Number(unitPrice.value);

    const rate = 62.7 + ((price - 500000) / 10000) * 0.1;

    const annualSales = price * 12;

    const annualSalary = annualSales * (rate / 100);

    const monthlySalary = annualSalary / 12.9;

    const annualBonus = monthlySalary * 0.075 * 12;

    priceDisplay.textContent = `${Math.floor(price / 10000)}万円`;

    salaryYear.textContent = `${Math.floor(annualSalary / 10000)}万円`;

    salaryMonth.textContent = `${(Math.floor((monthlySalary / 10000) * 10) / 10).toFixed(1)}万円`;

    salaryBonus.textContent = `${Math.floor(annualBonus / 10000)}万円`;

    salaryRate.textContent = `${(Math.floor(rate * 10) / 10).toFixed(1)}%`;
  }

  unitPrice.addEventListener("input", updateSalary);

  updateSalary();
}

// ======================
// Manager
// ======================

const managerUnitPrice = document.getElementById("managerUnitPrice");

if (managerUnitPrice) {
  const priceDisplay = document.getElementById("managerPriceDisplay");

  const salaryYear = document.getElementById("managerSalaryYear");

  const salaryMonth = document.getElementById("managerSalaryMonth");

  const salaryBonus = document.getElementById("managerSalaryBonus");

  const salaryRate = document.getElementById("managerSalaryRate");

  function updateManagerSalary() {
    const price = Number(managerUnitPrice.value);

    const rate = 66.0 + ((price - 600000) / 10000) * 0.1;

    const annualSales = price * 12;

    const annualSalary = annualSales * (rate / 100);

    const monthlySalary = annualSalary / 12.9;

    const annualBonus = monthlySalary * 0.085 * 12;

    priceDisplay.textContent = `${Math.floor(price / 10000)}万円`;

    salaryYear.textContent = `${Math.floor(annualSalary / 10000)}万円`;

    salaryMonth.textContent = `${(Math.floor((monthlySalary / 10000) * 10) / 10).toFixed(1)}万円`;

    salaryBonus.textContent = `${Math.floor(annualBonus / 10000)}万円`;

    salaryRate.textContent = `${(Math.floor(rate * 10) / 10).toFixed(1)}%`;
  }

  managerUnitPrice.addEventListener("input", updateManagerSalary);

  updateManagerSalary();
}

/* ============================
   Counter
============================ */

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (!entry.isIntersecting) return;

    const counter = entry.target;

    if (counter.dataset.counted) return;

    counter.dataset.counted = "true";

    const target =
      Number(counter.dataset.target);

    const isDecimal =
      String(counter.dataset.target).includes(".");

    let current = 0;

    const step = target / 60;

    function updateCounter() {

      current += step;

      if (current >= target) {

        counter.textContent = isDecimal
          ? target.toFixed(1)
          : target.toLocaleString();

        return;

      }

      counter.textContent = isDecimal
        ? current.toFixed(1)
        : Math.floor(current).toLocaleString();

      requestAnimationFrame(updateCounter);

    }

    updateCounter();

  });

}, {
  threshold: 0.3
});

counters.forEach((counter) => {
  counterObserver.observe(counter);
});

/* ============================
   Case Counter
============================ */

const plusCounters =
  document.querySelectorAll(".counter-plus");

const plusObserver =
  new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (!entry.isIntersecting) return;

      const counter = entry.target;

      if (counter.dataset.counted) return;

      counter.dataset.counted = "true";

      const target =
        Number(counter.dataset.target);

      let current = 0;

      const step =
        Math.max(1, target / 60);

      function update() {

        current += step;

        if (current >= target) {

          counter.textContent =
            `+${target}万円`;

          return;

        }

        counter.textContent =
          `+${Math.floor(current)}万円`;

        requestAnimationFrame(update);

      }

      update();

    });

  }, {
    threshold: 0.3
  });

plusCounters.forEach((counter) => {
  plusObserver.observe(counter);
});