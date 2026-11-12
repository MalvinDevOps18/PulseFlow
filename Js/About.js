const modeSelector = document.querySelector(".mode-selector");
const menuDrop = document.querySelector(".menu-drop");
const dropBack = document.querySelector(".dropBack");
const navDrop = document.querySelector(".nav-drop");

function closeMenu() {
  navDrop.classList.remove("active");
  dropBack.classList.remove("active");
}

modeSelector.addEventListener("click", function () {
  document.documentElement.classList.toggle("day-mode");
  modeSelector.classList.toggle("active");
});

menuDrop.addEventListener("click", function () {
  navDrop.classList.toggle("active");
  dropBack.classList.toggle("active");
});

dropBack.addEventListener("click", closeMenu);

window.addEventListener("resize", function () {
  if (getComputedStyle(menuDrop).display === "none") {
    closeMenu();
  }
});
