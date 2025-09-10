const documentRoot = document.documentElement;
const colorBtn = document.getElementById("colorize-btn");

// let lastScrollY = window.scrollY;
// const navbar = document.getElementById("navbar");

// window.addEventListener("scroll", () => {
//   hideNavbar();
// });

// function hideNavbar() {
//   if (window.scrollY > lastScrollY) {
//     navbar.style.top = "-70px";
//   } else {
//     navbar.style.top = "0";
//   }
//   lastScrollY = window.scrollY;
// }

colorBtn.addEventListener("click", () => {
  toggleTheme();
});
function toggleTheme() {
  const currentThemePrimary = getComputedStyle(documentRoot)
    .getPropertyValue("--primary")
    .trim();

  if (currentThemePrimary === "#fbffff") {
    documentRoot.style.setProperty("--primary", "#212324");
    documentRoot.style.setProperty("--secondary", "#eeecea");
    documentRoot.style.setProperty("--bg2", "#3B3D3D");
    documentRoot.style.setProperty("--navbar", "grey");
  } else if (currentThemePrimary === "#212324") {
    documentRoot.style.setProperty("--primary", "#fbffff");
    documentRoot.style.setProperty("--secondary", "#426e6f");
    documentRoot.style.setProperty("--bg2", "#dde9e9");
    documentRoot.style.setProperty("--navbar", "#426e6f");
  } else if (currentThemePrimary === "#404540ff") {
    documentRoot.style.setProperty("--primary", "#fbffff");
    documentRoot.style.setProperty("--secondary", "#426e6f");
    documentRoot.style.setProperty("--bg2", "#dde9e9");
    documentRoot.style.setProperty("--navbar", "#426e6f");
  }
}

colorBtn.addEventListener("dblclick", () => {
  secretTheme();
});
function secretTheme() {
  documentRoot.style.setProperty("--primary", "#404540ff");
  documentRoot.style.setProperty("--secondary", "#eb7789ff");
  documentRoot.style.setProperty("--bg2", "#3c3f3bff");
  documentRoot.style.setProperty("--navbar", "#eb7789ff");
}
