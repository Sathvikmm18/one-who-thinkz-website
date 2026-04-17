const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

reveals.forEach((el) => revealObserver.observe(el));

const form = document.querySelector(".contact-form");
const feedback = document.querySelector(".form-feedback");

if (form && feedback) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton ? submitButton.textContent : "";

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    feedback.textContent = "";

    try {
      const response = await fetch(form.action, {
        method: form.method,
        headers: {
          Accept: "application/json",
        },
        body: new FormData(form),
      });

      if (response.ok) {
        feedback.textContent = "Message sent successfully. Thank you!";
        form.reset();
      } else {
        feedback.textContent =
          "Could not send right now. Please try again in a moment.";
      }
    } catch (error) {
      feedback.textContent =
        "Network issue while sending. Please check your connection and retry.";
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    }
  });
}

const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;
    navbar.classList.remove("open");
  });
});
