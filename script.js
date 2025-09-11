// Want the code to start further down the page so...
// filler comment
// filler comment
// filler comment
// filler comment

const documentRoot = document.documentElement;
const colorBtn = document.getElementById("colorize-btn");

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
colorBtn.addEventListener("click", () => {
  toggleTheme();
});

function secretTheme() {
  documentRoot.style.setProperty("--primary", "#404540ff");
  documentRoot.style.setProperty("--secondary", "#eb7789ff");
  documentRoot.style.setProperty("--bg2", "#3c3f3bff");
  documentRoot.style.setProperty("--navbar", "#eb7789ff");
}
colorBtn.addEventListener("dblclick", () => {
  secretTheme();
});

// Had some issues with the hiding of the navbar.
// When i clicked a link that went further down the page
// it still counts as scrolling down and that leads to some weird scenarios,
// therefore i added a ignoreScroll variable that "activates" when a link in the navbar is clicked.
// It is set up to a timer, but if the timer is running and a new link is clicked
// the timer does clear and start again.
// therefore i made a seperate function to that clears the timer before starting a new one
// It bacame kind of messy but i learnt a lot :)

const navbar = document.getElementById("navbar");
const navbarLinks = document.querySelectorAll("#navbar a"); // Attach click handler to all navbar links

let lastScrollY = window.scrollY; // number of pixels the window is currently scrolled
let ignoreScroll = false; // set to false by default
let timeoutId; // store the timeout

const scrollIgnoreTime = 800; // ms (0.8s)

function hideNavbar() {
  if (ignoreScroll === true) {
    return;
  } else if (window.scrollY > lastScrollY) {
    navbar.style.top = "-70px";
  } else {
    navbar.style.top = "0";
  }
  lastScrollY = window.scrollY;
}
window.addEventListener("scroll", () => {
  hideNavbar();
});

function startIgnoringScroll(time) {
  ignoreScroll = true;

  // clear timer first!
  clearTimeout(timeoutId);

  // start a new timer
  timeoutId = setTimeout(() => {
    ignoreScroll = false;
  }, time);
}

//adding an eventlistener for each link(a) in the navbar and running that starts
navbarLinks.forEach((a) => {
  a.addEventListener("click", () => {
    startIgnoringScroll(scrollIgnoreTime);
  });
});
