const display = document.querySelector(".display");
const options = document.querySelector(".options");
const thirdContainer = document.querySelector(".thirdContainer");
const selectLabel = document.querySelector(".select > div:first-child p");

const navMonth = document.getElementById("navMonth");
const NavDay = document.getElementById("NavDay");
const time = document.querySelector(".time");
const modeSelector = document.querySelector(".mode-selector");
const menuDrop = document.querySelector(".menu-drop");
const dropBack = document.querySelector(".dropBack");
const navDrop = document.querySelector(".nav-drop");

const launch = document.querySelector(".launch");
const launchBox = document.querySelector(".launch-box");

const searchBar = document.getElementById("input");
const reload = document.querySelector(".reload");
const loading = document.querySelector(".loading");
let searchText = "";
let seletCat = "All muscle groups";
let currentSelect;

modeSelector.addEventListener("click", function () {
  document.documentElement.classList.toggle("day-mode");
  modeSelector.classList.toggle("active");
});

const months = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

let Exercise = [];
const IMG_BASE =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
display.addEventListener("click", function () {
  openOption();
});

function timeSetting() {
  let actualDate = new Date();
  navMonth.textContent =
    months[actualDate.getMonth()] + " " + actualDate.getDate();
  time.textContent = actualDate.getHours() + ":" + actualDate.getMinutes();
}

timeSetting();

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

searchBar.addEventListener("input", function () {
  searchText = searchBar.value.toLowerCase();

  sortingWorkouts();
});

function sortingWorkouts() {
  let visible = Exercise.filter((f) => {
    let searching = f.name.toLowerCase().includes(searchText);
    let catting =
      seletCat === "All muscle groups" || f.primaryMuscles[0] === seletCat;
    return searching && catting;
  });

  displayWorkouts(visible);
}

function openOption() {
  options.classList.toggle("active");
  display.classList.toggle("active");
}

function randomMins() {
  const workoutMins = [
    "10",
    "15",
    "20",
    "25",
    "30",
    "35",
    "40",
    "45",
    "50",
    "60",
  ];
  let timeIntake = workoutMins[Math.floor(Math.random() * workoutMins.length)];

  return timeIntake;
}

function randomKcals() {
  const workoutKcals = [
    "80",
    "20",
    "60",
    "24",
    "40",
    "100",
    "30",
    "30",
    "50",
    "120",
  ];
  let kcalIntake =
    workoutKcals[Math.floor(Math.random() * workoutKcals.length)];

  return kcalIntake;
}

function randomWorkouts() {
  let arrayRandom = [];
  for (let i = 0; i < 52; i++) {
    let randomIndex = Math.floor(Math.random() * Exercise.length);
    arrayRandom.push(Exercise[randomIndex]);
  }
  return arrayRandom;
}

function displayWorkouts(list) {
  let itemRandom = list.map((a) => {
    return `<div class="timeCards" data-id="${a.id}">
          <img
            src="${IMG_BASE + a.images[0]}"
            alt="img"
          />
          <div class="timeBack"></div>
          <div class="time-sections">
            <div class="time-top">
              <div><p>${a.mechanic === "compound" ? "Gym" : "Home"}</p></div>
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
                  <path
                    d="M11.29 20.66c.2.2.45.29.71.29s.51-.1.71-.29l7.5-7.5c2.35-2.35 2.35-6.05 0-8.41-2.3-2.28-5.85-2.35-8.21-.2-2.36-2.15-5.91-2.09-8.21.2-2.35 2.36-2.35 6.06 0 8.41zM5.21 6.16C6 5.38 7 4.99 8.01 4.99s2.01.39 2.79 1.17l.5.5c.39.39 1.02.39 1.41 0l.5-.5c1.56-1.56 4.02-1.56 5.59 0 1.56 1.57 1.56 4.02 0 5.58l-6.79 6.79-6.79-6.79a3.91 3.91 0 0 1 0-5.58Z"
                  ></path>
                </svg>
              </div>
            </div>
            <div class="time-down">
              <div class="first-row">
                <div>${a.primaryMuscles[0]}</div>
                <div>${a.secondaryMuscles[0] ?? "No secondary"}</div>
              </div>
              <div class="second-row">
                <h4>${a.name}</h4>
                <div class="last">
                  <div class="cals">
                    <div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
                        <path
                          d="M21 13c0-4.88-4.12-9-9-9s-9 4.12-9 9 4.12 9 9 9 9-4.12 9-9m-9 7c-3.79 0-7-3.21-7-7s3.21-7 7-7 7 3.21 7 7-3.21 7-7 7"
                        ></path>
                        <path
                          d="M13 12V8h-2v6h6v-2zm5.7-9.71-.71.71-.71.71 1.51 1.5 1.5 1.5L21 6l.71-.71-1.51-1.5zM3.71 6.71l1.49-1.5 1.5-1.5L5.99 3l-.71-.71-1.49 1.5-1.5 1.5L3 6z"
                        ></path>
                      </svg>
                      <p class="randomTime">${randomMins()} min</p>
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
                        <path
                          d="M17.55 7.17c-.29-.19-.65-.22-.97-.08-.31.14-.53.44-.58.78 0 .01-.08.57-.38 1.28-.06-.81-.27-1.69-.73-2.6-1.07-2.14-4.2-4.29-4.33-4.38a1 1 0 0 0-1.04-.04c-.33.18-.53.54-.52.92 0 .02.02 1.83-2.48 4.33C4.22 9.68 3 12.19 3 14.64 3 18.12 5.46 22 9 22c.38 0 .73-.21.89-.55s.13-.74-.09-1.05c-1.2-1.6-1.04-3.09-.55-4.21C9.95 19.75 12.09 22 15 22s6-1.96 6-7.5c0-4.98-3.31-7.24-3.45-7.33M15 20c-2.39 0-4-2.61-4-6.5 0-.39-.23-.75-.59-.91a1 1 0 0 0-.41-.09c-.24 0-.47.08-.66.25-1.28 1.12-2.99 3.64-2.3 6.49-1.23-1.02-2.05-2.9-2.05-4.59 0-1.9 1.02-3.93 2.94-5.85 1.59-1.59 2.36-2.99 2.73-4.03.91.76 1.99 1.78 2.44 2.69.72 1.43.71 2.87-.03 4.66-.16.39-.06.85.26 1.13s.78.33 1.15.12c1.65-.93 2.53-2.36 3-3.49.71.9 1.51 2.42 1.51 4.62 0 5.1-3.06 5.5-4 5.5Z"
                        ></path>
                      </svg>
                      <p>${a.level}</p>
                    </div>
                  </div>
                  <div class="start"><p>Start</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
  });

  itemRandom = itemRandom.join("");
  thirdContainer.innerHTML = itemRandom;
}

thirdContainer.addEventListener("click", function (e) {
  let timeCards = e.target.closest(".timeCards");
  if (!timeCards) {
    return;
  }
  currentSelect = Exercise.find((f) => f.id === timeCards.dataset.id);
  openPage();
});

function openPage() {
  window.location.href = `workout_spec.html?id=${currentSelect.id}`;
}

/* thirdContainer.addEventListener("click", function (e) {
  let start = e.target.closest(".start");
  if (!start) {
    return;
  }
  let timeCards = start.closest(".timeCards");
  let randomTime = timeCards.querySelector(".randomTime");
  launch.classList.add("active");
  let foundExercise = Exercise.find((f) => f.id === timeCards.dataset.id);
  currentSelect = [
    {
      ...foundExercise,
      randomTime: randomTime.textContent.split(" ")[0],
    },
  ];
  console.log(currentSelect);
  launching();
}); */

/* function launching() {
  const ex = currentSelect[0];
  launchBox.innerHTML = `<div class="launch-top">
          <div class="launch-logo">
            <figure>
              <img src="/Images/dumbbell.svg" alt="icon" />
            </figure>
            <div>
              <small>${ex.mechanic === "compound" ? "Gym" : "Home"}</small>
              <h3>${ex.name}</h3>
            </div>
          </div>
          <div class="cancel">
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

        <div class="launch-parts">
          <div>${ex.primaryMuscles[0]}</div>
          <div>${ex.secondaryMuscles[0] ?? "No secondary"}</div>
        </div>

        <div class="launch-timer">
          <div class="launch-time-top">
            <figure class="minus">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-minus preview-icon"
              >
                <path d="M5 12h14" />
              </svg>
            </figure>
            <div class="launch-time">
              <h2>${Number(ex.randomTime)}</h2>
              <small>min</small>
            </div>
            <figure class="add">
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
            </figure>
          </div>
          <div class="launch-kcals">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="M17.55 7.17c-.29-.19-.65-.22-.97-.08-.31.14-.53.44-.58.78 0 .01-.08.57-.38 1.28-.06-.81-.27-1.69-.73-2.6-1.07-2.14-4.2-4.29-4.33-4.38a1 1 0 0 0-1.04-.04c-.33.18-.53.54-.52.92 0 .02.02 1.83-2.48 4.33C4.22 9.68 3 12.19 3 14.64 3 18.12 5.46 22 9 22c.38 0 .73-.21.89-.55s.13-.74-.09-1.05c-1.2-1.6-1.04-3.09-.55-4.21C9.95 19.75 12.09 22 15 22s6-1.96 6-7.5c0-4.98-3.31-7.24-3.45-7.33M15 20c-2.39 0-4-2.61-4-6.5 0-.39-.23-.75-.59-.91a1 1 0 0 0-.41-.09c-.24 0-.47.08-.66.25-1.28 1.12-2.99 3.64-2.3 6.49-1.23-1.02-2.05-2.9-2.05-4.59 0-1.9 1.02-3.93 2.94-5.85 1.59-1.59 2.36-2.99 2.73-4.03.91.76 1.99 1.78 2.44 2.69.72 1.43.71 2.87-.03 4.66-.16.39-.06.85.26 1.13s.78.33 1.15.12c1.65-.93 2.53-2.36 3-3.49.71.9 1.51 2.42 1.51 4.62 0 5.1-3.06 5.5-4 5.5Z"
              ></path>
            </svg>
            <div>
              <p>~</p>
              <h4>${randomKcals()}</h4>
              <p>kcal burnt</p>
            </div>
          </div>
        </div>

        <div class="launch-buttons">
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
            <h3>Routine</h3>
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
              <path
                d="M6.51 18.87c.15.09.32.13.49.13s.36-.05.51-.14l10-6c.3-.18.49-.51.49-.86s-.18-.68-.49-.86l-10-6a.99.99 0 0 0-1.01-.01c-.31.18-.51.51-.51.87v12c0 .36.19.69.51.87Z"
              ></path>
            </svg>
            <h3>Start</h3>
          </div>
        </div>`;
} */

/* launchBox.addEventListener("click", function (e) {
  let cancel = e.target.closest(".cancel");
  let add = e.target.closest(".add");
  let minus = e.target.closest(".minus");
  let h2 = e.target.closest("h2");
  if (cancel) {
    launch.classList.remove("active");
  } else if (add) {
  } else {
  }
}); */

function category(index) {
  /*   let newArrayCat = [...new Set(index.map((m) => m.category))]; */

  let newArrayCat = [];
  index.forEach((e) => {
    let occurance = newArrayCat.some((s) => {
      return s === e.primaryMuscles[0];
    });

    if (!occurance) {
      newArrayCat.push(e.primaryMuscles[0]);
    }
  });

  let itemCat = newArrayCat.map((n) => {
    return `<p value="${n}">${n}</p>`;
  });

  itemCat = itemCat.join("");
  options.innerHTML += itemCat;
}

function closeOption() {
  options.classList.remove("active");
  display.classList.remove("active");
}

options.addEventListener("click", function (e) {
  let row = e.target.closest("p");
  if (!row) {
    return;
  }
  seletCat = row.textContent.trim();
  selectLabel.textContent = row.textContent;
  sortingWorkouts();
});

function location(index) {
  let arrayLocation = [...new Set(index.map((e) => e.mechanic))];

  console.log(arrayLocation);
}

document.addEventListener("click", function (e) {
  if (!e.target.closest(".select")) closeOption();
});

async function loadExercises() {
  const response = await fetch("/Data/Exercise.json");
  Exercise = await response.json();
  console.log(Exercise);
  category(Exercise);
  displayWorkouts(randomWorkouts());
  location(Exercise);
}

reload.addEventListener("click", function () {
  interval();
});

function interval() {
  loading.classList.remove("active");
  thirdContainer.innerHTML = "";

  setTimeout(async function () {
    await loadExercises(); // wait until the new cards are rendered
    loading.classList.add("active"); // then hide the banner
  }, 2000);
}

interval();
