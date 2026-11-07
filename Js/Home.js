const navDrop = document.querySelector(".nav-drop");
const menuDrop = document.querySelector(".menu-drop");
const dropBack = document.querySelector(".dropBack");
const cat = document.querySelector(".cat");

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

const modeSelector = document.querySelector(".mode-selector");

// 1. When the page loads, use the theme saved last time (if any)
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.dataset.theme = savedTheme;
}

function categoriesSelect(index) {
  let eachCat = [];
  let occurance = eachCat.some((s) => {
    return s.category === index.category;
  });

  if (!occurance) {
    eachCat.push(index.category);
  }

  let item = eachCat.splice(0, 3).map((m) => {
    return ` <div>
            <p>${m}</p>
          </div>`;
  });
  item = item.join("");
  cat.innerHTML = item;
}

async function loadExercises() {
  const response = await fetch("/Data/Exercise.json");
  const Exercise = await response.json();
  console.log(Exercise);
  categoriesSelect(Exercise);
}

loadExercises();
