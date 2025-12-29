const translations = {
  nl: {
    nav_home: "Home",
    nav_about: "Over",
    nav_products: "Producten",
    home_title: "Mode & Kleermakerij",
    home_text: "Lorem ipsum dolor sit amet.",
    about_title: "Over Ons",
    about_text: "Lorem ipsum dolor sit amet.",
    products_title: "Onze Producten"
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_products: "Products",
    home_title: "Fashion & Tailoring",
    home_text: "Lorem ipsum dolor sit amet.",
    about_title: "About Us",
    about_text: "Lorem ipsum dolor sit amet.",
    products_title: "Our Products"
  },
  tr: {
    nav_home: "Ana Sayfa",
    nav_about: "Hakkında",
    nav_products: "Ürünler",
    home_title: "Moda ve Terzilik",
    home_text: "Lorem ipsum dolor sit amet.",
    about_title: "Hakkımızda",
    about_text: "Lorem ipsum dolor sit amet.",
    products_title: "Ürünlerimiz"
  }
};

const langSelect = document.getElementById("languageSwitcher");
const themeToggle = document.getElementById("themeToggle");

function setLanguage(lang) {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  localStorage.setItem("lang", lang);
}

langSelect.value = localStorage.getItem("lang") || "nl";
setLanguage(langSelect.value);
langSelect.onchange = e => setLanguage(e.target.value);

const theme = localStorage.getItem("theme") || "light";
document.documentElement.dataset.theme = theme;

themeToggle.onclick = () => {
  const newTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = newTheme;
  localStorage.setItem("theme", newTheme);
};
