// 1. Dark Mode Toggle
const themeToggleBtn = document.getElementById("theme-toggle");

const updateThemeButtonLabel = (isDark) => {
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
  themeToggleBtn.setAttribute("aria-pressed", String(isDark));
};

themeToggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDarkActive = document.body.classList.contains("dark-mode");
  updateThemeButtonLabel(isDarkActive);
});

// 2. Form Handling (tanpa reload & tanpa alert)
const contactForm = document.getElementById("contact-form");
const namaInput = document.getElementById("nama");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const namaUser = namaInput.value.trim();
  if (!namaUser) {
    return;
  }

  formFeedback.textContent = `Halo ${namaUser}, pesan Anda berhasil terkirim!`;
  contactForm.reset();
});

// 3. Smooth Scroll untuk menu navigasi
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      event.preventDefault();
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});