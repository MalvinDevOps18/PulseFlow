const navDrop = document.querySelector(".nav-drop");
const menuDrop = document.querySelector(".menu-drop");
const dropBack = document.querySelector(".dropBack");
const cat = document.querySelector(".cat");
const group = document.querySelectorAll(".group");
const moveButtons = document.querySelector(".move-buttons");
let Exercise = [];
const IMG_BASE =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";

function closeMenu() {
  navDrop.classList.remove("active");
  dropBack.classList.remove("active");
}

moveButtons.addEventListener("click", function (e) {
  const left = e.target.closest(".left");
  const right = e.target.closest(".right");

  if (!left && !right) return;

  moveButtons
    .querySelectorAll("div")
    .forEach((b) => b.classList.remove("active"));

  if (left) {
    left.classList.add("active");
    group.forEach((g) => {
      g.style.animation = `scrollEffect 20s linear infinite`;
    });
  } else {
    right.classList.add("active");
    group.forEach((g) => {
      g.style.animation = `scrollEffect 20s linear infinite reverse`;
    });
  }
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

const modeSelector = document.querySelector(".mode-selector");

// 1. When the page loads, use the theme saved last time (if any)
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.dataset.theme = savedTheme;
}

function categoriesSelect(index) {
  const eachCat = [...new Set(index.map((e) => e.category))].slice(0, 3);

  let item = eachCat.splice(0, 3).map((m) => {
    return ` <div class="div" data-category = ${m}>
            <p>${m}</p>
          </div>`;
  });
  item = item.join("");
  cat.innerHTML = item;
}

cat.addEventListener("click", function (e) {
  let specCat = e.target.closest(".div");
  if (!specCat) {
    return;
  }

  cat.querySelectorAll(".div").forEach((d) => d.classList.remove("active"));
  specCat.classList.add("active");
  let catCategory = specCat.dataset.category;

  movingRow(catCategory);
});

function specIndex(index) {
  let onecat = [];

  index.forEach((e) => {
    let occurance = onecat.some((o) => {
      return o === index.category;
    });
    if (!occurance) {
      onecat.push(index.category);
    }
  });

  return onecat.splice(0, 1);
}

function movingRow(id) {
  let newRow = Exercise.filter((f) => f.category === id);

  let itemCat = newRow.splice(0, 8).map((n) => {
    return `<div class="cards">
            <div class="card-back"></div>
            <img src="${IMG_BASE + n.images[0]}" alt="${n.name}" />
            <div class="top-strength">
              <div>
                <p>${n.category}</p>
              </div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
                  <path d="M3 13h8v8h2v-8h8v-2h-8V3h-2v8H3z"></path>
                </svg>
              </div>
            </div>
            <div class="down-details">
              <p>Rock Solid</p>
              <p>${n.primaryMuscles}</p>
            </div>
          </div>`;
  });

  itemCat = itemCat.join("");
  group.forEach((g) => {
    g.innerHTML = itemCat;
  });
}

async function loadExercises() {
  const response = await fetch("/Data/Exercise.json");
  Exercise = await response.json();
  console.log(Exercise);
  categoriesSelect(Exercise);
  movingRow("strength");
}

loadExercises();
