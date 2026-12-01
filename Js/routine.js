let routineArray = [];
try {
  routineArray = JSON.parse(localStorage.getItem("Rkey")) || [];
} catch {
  routineArray = [];
}

function saveData() {
  localStorage.setItem("Rkey", JSON.stringify(routineArray));
}

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

let Exercise = [];
const IMG_BASE =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";

const display = document.querySelector(".display");
const search = document.querySelector("#search");
let searchText = "";
const buttons = document.querySelector(".buttons");
let button = "All";

function sorting() {
  return routineArray.map((r) => ({
    ...Exercise.find((f) => f.id === r.id),
    date: new Date(r.date),
  }));
}

search.addEventListener("input", function () {
  searchText = search.value.toLowerCase();

  filtering();
});

function distributeButton() {
  let catArray = [...new Set(sorting().map((m) => m.level))];
  let itemLevel = catArray.map((m) => {
    return `<div value="${m}"><p>${m}</p></div>`;
  });
  itemLevel = itemLevel.join("");
  buttons.innerHTML += itemLevel;
}

buttons.addEventListener("click", function (e) {
  let row = e.target.closest("div");
  if (!row) {
    return;
  }

  buttons
    .querySelectorAll("[value]")
    .forEach((d) => d.classList.remove("active"));
  row.classList.add("active");

  let valueRemain = row.getAttribute("value");
  console.log(valueRemain);

  button = valueRemain;
  filtering();
});

function filtering() {
  let visible = sorting().filter((f) => {
    let searching = f.name.toLowerCase().includes(searchText);
    let catting = button === "All" || f.level === button;
    return searching && catting;
  });

  distribute(visible);
}

function distribute(index) {
  let item = index.map((m) => {
    let second = m.secondaryMuscles?.[0];
    return `   <section class="workout" data-id="${m.id}">
          <img
            class="cover"
            src="${IMG_BASE + m.images[0]}"
            alt="${m.name}"
          />

          <button class="remove" aria-label="Remove workout">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              viewBox="0 0 24 24"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div class="info">
            <div class="details">
              <h1>${m.name}</h1>
              <p class="added">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
                  <path d="M8 3v4M16 3v4M3.5 10h17" />
                </svg>
                <span>Added ${months[m.date.getMonth()]} ${m.date.getDate()}, ${m.date.getFullYear()}</span>
              </p>
            </div>

            <div class="focus">
              <small>Focus</small>
              <div class="muscles">
                <span>${m.primaryMuscles[0]}</span>
                ${second ? `<span>${second}</span>` : ""}
              </div>
            </div>

            <button class="start">
              <div class="play">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M7 4.8v14.4a1 1 0 0 0 1.5.86l12-7.2a1 1 0 0 0 0-1.72l-12-7.2A1 1 0 0 0 7 4.8z"
                  />
                </svg>
              </div>
              <p>Start workout</p>
              <svg
                class="arrows"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M6 6l6 6-6 6M12 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </section>`;
  });

  item = item.join("");
  display.innerHTML = item;
}

display.addEventListener("click", function (e) {
  const start = e.target.closest(".start");
  const remove = e.target.closest(".remove");

  if (!start && !remove) return;

  const id = e.target.closest(".workout").dataset.id;

  if (start) {
    window.location.href = `workout_spec.html?id=${id}`;
  }

  if (remove) {
    routineArray = routineArray.filter((r) => r.id !== id);
    saveData();
    distribute();
  }
});

function openPage(index) {
  window.location.href = `workout_spec.html?id=${index}`;
}

async function loadExercises() {
  let response = await fetch("/Data/Exercise.json");
  Exercise = await response.json();
  console.log(sorting());
  distribute(sorting());
  distributeButton();
}

loadExercises();
