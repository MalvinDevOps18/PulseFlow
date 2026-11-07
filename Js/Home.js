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

window.addEventListener("resize", function () {
  if (getComputedStyle(menuDrop).display === "none") {
    closeMenu();
  }
});

async function loadExercises() {
  const response = await fetch("/Data/Exercise.json");
  const Exercise = await response.json();
  console.log(Exercise);
}

loadExercises();
