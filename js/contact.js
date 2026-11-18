document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contactForm");

  if (!form) return;

  const submitBtn = document.getElementById("submitBtn");
  const formError = document.getElementById("formError");

  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    formError.style.display = "none";

    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.textContent = "送信中...";

    const formData = new FormData(form);

    try {

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {

        window.location.href = "/contact/thanks/";

      } else {

        throw new Error(
          result.message || "送信に失敗しました。"
        );

      }

    } catch (error) {

      formError.textContent =
        "送信に失敗しました。通信環境をご確認のうえ、時間をおいて再度お試しください。";

      formError.style.display = "block";

      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }

  });

});