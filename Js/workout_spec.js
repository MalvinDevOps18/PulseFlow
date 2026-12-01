const modeSelector = document.querySelector(".mode-selector");
const menuDrop = document.querySelector(".menu-drop");
const dropBack = document.querySelector(".dropBack");
const navDrop = document.querySelector(".nav-drop");

const navMonth = document.getElementById("navMonth");
const NavDay = document.getElementById("NavDay");
const time = document.querySelector(".time");

const backClick = document.querySelector(".backClick");

backClick.addEventListener("click", function () {
  window.location.href = `Workout.html`;
});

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

function timeSetting() {
  let actualDate = new Date();
  navMonth.textContent =
    months[actualDate.getMonth()] + " " + actualDate.getDate();
  time.textContent = actualDate.getHours() + ":" + actualDate.getMinutes();
}

timeSetting();

let params = new URLSearchParams(window.location.search);
const IMG_BASE =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
let Exercise = [];
let minute = 20;
let kcalLost = 60;

const display = document.querySelector(".display");

const launch = document.querySelector(".launch");
const launchBox = document.querySelector(".launch-box");

function main() {
  let newId = params.get("id");
  let newItem = Exercise.find((f) => f.id === newId);
  console.log(newItem);
  return newItem;
}

function displayOutput() {
  let ex = main();
  const secondary = ex.secondaryMuscles?.[0];
  const equipment = ex.equipment;
  const force = ex.force;
  const steps = ex.instructions ?? [];
  let circle = "";
  steps.forEach((step, index) => {
    circle += `<div class="eachInstruction"><p>${index + 1}</p></div>`;
  });

  display.innerHTML = `<div class="main-left">
          <img src="${IMG_BASE + ex.images[0]}" alt="${ex.name}" class="currentIMG"/>
          <div class="thumbs">
            <div class="thumb" data-label="Start">
              <img
                src="${IMG_BASE + ex.images[0]}"
                alt="${ex.name}"
              />
            </div>
            <div class="thumb" data-label="Finish">
              <img src="${IMG_BASE + ex.images[1]}" alt="" />
            </div>
          </div>
        </div>
        <div class="main-right">
          <div class="header">
            <small>${ex.level}</small>
            <h1>${ex.name}</h1>
          </div>
          <div class="second">
            <div class="instructions">
            ${circle}
              <h5>instructions</h5>
            </div>
            <div class="para">
              <p>
                ${ex.instructions[0]}
              </p>
            </div>
          </div>
          <div class="specs">
            <div class="eachSpec">
              <span>Equipment</span>
              ${equipment ? `<h4>${equipment}</h4>` : `<h4>No equipment</h4>`}
            </div>
            <div class="eachSpec">
              <span>Force</span>
             ${force ? `<h4>${force}</h4>` : `<h4>No force</h4>`}
            </div>
            <div class="eachSpec">
              <span>Type</span>
              <h4>${ex.mechanic === "compound" ? "Gym" : "Home"}</h4>
            </div>
          </div>
          <div class="muscle-parts">
            <div><p>${ex.primaryMuscles[0]}</p></div>
           ${secondary ? `<div><p>${secondary}</p></div>` : ""}
          </div>
          <div class="buttons">
            <div class="routine">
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
              <p>Add to Routine</p>
            </div>
            <div class="start">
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
              <p>Start workout</p>
            </div>
          </div>
        </div>`;

  const circles = display.querySelectorAll(".eachInstruction");
  const paragraph = display.querySelector(".para p");

  function showStep(number) {
    for (let i = 0; i < circles.length; i++) {
      circles[i].classList.remove("active");
    }

    circles[number].classList.add("active");

    paragraph.textContent = steps[number];
  }

  for (let i = 0; i < circles.length; i++) {
    circles[i].addEventListener("click", function () {
      showStep(i);
    });
  }

  if (steps.length > 0) {
    showStep(0);
  }
}

function closing() {
  launch.classList.remove("active");
}

display.addEventListener("click", function (e) {
  const thumb = e.target.closest(".thumb");
  const start = e.target.closest(".start");
  const routine = e.target.closest(".routine");

  if (thumb) {
    const smallImage = thumb.querySelector("img");
    display.querySelector(".currentIMG").src = smallImage.src;

    const allThumbs = display.querySelectorAll(".thumb");
    allThumbs.forEach((t) => t.classList.remove("active"));
    thumb.classList.add("active");
  }

  if (start) {
    launch.classList.add("active");
  }

  if (routine) {
    addRoutine();
  }
});

function addRoutine() {
  let exId = params.get("id");

  if (exId && !routineArray.some((r) => r.id === exId)) {
    routineArray.push({ id: exId, date: new Date() });
    saveData();
  }

  display.querySelector(".routine").classList.add("active");
  display.querySelector(".routine p").textContent = "Added workout";
  launchBox.querySelector(".routing h3").textContent = "Added";
  launchBox.querySelector(".routing").classList.add("active");
}

function checkSaved() {
  let exId = params.get("id");

  if (routineArray.some((r) => r.id === exId)) {
    display.querySelector(".routine").classList.add("active");
    launchBox.querySelector(".routing").classList.add("active");
    display.querySelector(".routine p").textContent = "Added workout";
    launchBox.querySelector(".routing h3").textContent = "Added";
  }
}

launchBox.addEventListener("click", function (e) {
  let cancel = e.target.closest(".cancel");
  let add = e.target.closest(".add");
  let minus = e.target.closest(".minus");
  const timeText = launchBox.querySelector(".launch-time h2");
  const kcalText = launchBox.querySelector(".launch-kcals h4");
  const Starting = e.target.closest(".Starting");
  const routing = e.target.closest(".routing");
  if (Starting) {
    sending();
    closing();
  }

  if (routing) {
    addRoutine();
  }

  if (cancel) {
    launch.classList.remove("active");
  }
  if (add) {
    minute += 5;
    kcalLost += 15;
    timeText.textContent = minute;
    kcalText.textContent = kcalLost;
  }
  if (minus) {
    if (minute > 5) {
      minute -= 5;
    } else if (minute > 1) {
      minute -= 1;
    }
    timeText.textContent = minute;

    if (kcalLost > 25) {
      kcalLost -= 15;
    } else if (kcalLost > 15) {
      kcalLost -= 5;
    }
    kcalText.textContent = kcalLost;
  }
});

function launching() {
  let ex = main();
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
              <h2>${minute}</h2>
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
              <h4>${kcalLost}</h4>
              <p>kcal burnt</p>
            </div>
          </div>
        </div>

        <div class="launch-buttons">
          <div class= "routing">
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
          <div class="Starting">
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
}

function sending() {
  window.location.href = `Timer.html?id=${main().id}&time=${minute}&kcal=${kcalLost}`;
}

display.addEventListener("click", function (e) {});

async function loadExercises() {
  let Response = await fetch("/Data/Exercise.json");
  Exercise = await Response.json();
  displayOutput();
  launching();
  checkSaved();
}

loadExercises();
