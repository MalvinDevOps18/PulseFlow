const navDrop = document.querySelector(".nav-drop");
const menuDrop = document.querySelector(".menu-drop");
const dropBack = document.querySelector(".dropBack");

function closeMenu() {
  navDrop.classList.remove("active");
  dropBack.classList.remove("active");
}

menuDrop.addEventListener("click", function () {
  navDrop.classList.toggle("active");
  dropBack.classList.toggle("active");
});

dropBack.addEventListener("click", closeMenu);

// Close the menu when the screen gets wide enough that the button is hidden
window.addEventListener("resize", function () {
  if (getComputedStyle(menuDrop).display === "none") {
    closeMenu();
  }
});
