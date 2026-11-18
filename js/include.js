function includeHTML(selector, file, callback) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      const target = document.querySelector(selector);
      target.innerHTML = data;

      if (callback) {
        callback();   // ← これが超重要
      }
    });
}
