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

// ✅ UPDATED FORM LOGIC
const form = document.querySelector(".contact-form");
const feedback = document.querySelector(".form-feedback");

if (form && feedback) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const data = new FormData(form);

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: data,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        feedback.textContent = "✅ Message sent successfully!";
        feedback.style.color = "lightgreen";
        form.reset();
      } else {
        feedback.textContent = "❌ Failed to send. Try again!";
        feedback.style.color = "red";
      }
    } catch (error) {
      feedback.textContent = "⚠️ Network error!";
      feedback.style.color = "orange";
    }
  });
}

// Navbar logic unchanged
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;
    navbar.classList.remove("open");
  });
});