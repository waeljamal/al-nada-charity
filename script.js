
const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

let currentLanguage = "ar";

// Language switching
languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "ar" ? "en" : "ar";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  document.body.classList.toggle(
    "english",
    currentLanguage === "en"
  );

  document.querySelectorAll("[data-ar][data-en]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageToggle.textContent = currentLanguage === "ar" ? "EN" : "AR";
});

// Mobile menu
menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

// Close menu after selecting a section
document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();
