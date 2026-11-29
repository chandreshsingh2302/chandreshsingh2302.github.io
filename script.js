// Task 3 — JavaScript interactions for Chandresh Singh's portfolio

// 1. Dark/light mode: toggle a data attribute on the root HTML element.
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");

themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.dataset.theme !== "light";
  document.documentElement.dataset.theme = isLight ? "light" : "dark";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeIcon.textContent = isLight ? "☾" : "☀";
  themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
});

// 2. Contact form: validate required fields and email format before continuing.
const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = emailInput.value.trim();
  const message = document.getElementById("message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  emailInput.removeAttribute("aria-invalid");
  formStatus.classList.remove("success");

  if (!email) {
    emailInput.setAttribute("aria-invalid", "true");
    formStatus.textContent = "Please enter your email address.";
    emailInput.focus();
    return;
  }

  if (!emailPattern.test(email)) {
    emailInput.setAttribute("aria-invalid", "true");
    formStatus.textContent = "Please enter a valid email address, such as name@example.com.";
    emailInput.focus();
    return;
  }

  if (!name || !message) {
    formStatus.textContent = "Please complete your name and message before submitting.";
    return;
  }

  formStatus.classList.add("success");
  formStatus.textContent = "Your details look good. Opening your email application…";

  const subject = encodeURIComponent("Portfolio contact from " + name);
  const body = encodeURIComponent("From: " + name + " (" + email + ")\n\n" + message);
  window.location.href =
    "mailto:casingh2004@gmail.com?subject=" + subject + "&body=" + body;
});

// Clear the email error as soon as the user edits the field.
emailInput.addEventListener("input", () => {
  emailInput.removeAttribute("aria-invalid");
  formStatus.textContent = "";
  formStatus.classList.remove("success");
});

// 3. Back to top: reveal the button after scrolling and smoothly return to page top.
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("is-visible", window.scrollY > 350);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Keep the copyright year current.
document.getElementById("year").textContent = new Date().getFullYear();
