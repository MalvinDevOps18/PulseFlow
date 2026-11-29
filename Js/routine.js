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

function sorting() {
  return routineArray.map((r) => ({
    ...Exercise.find((f) => f.id === r.id),
    date: new Date(r.date),
  }));
}

function distribute() {
  let item = sorting().map((m) => {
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
  let work = e.target.closest(".workout");
  if (!work) {
    return;
  }
  let sendId = work.dataset.id;
  let start = work.querySelector(".start");

  if (start) {
    openPage(sendId);
  } else {
    return;
  }
});

function openPage(index) {
  window.location.href = `workout_spec.html?id=${index}`;
}

async function loadExercises() {
  let response = await fetch("/Data/Exercise.json");
  Exercise = await response.json();
  console.log(sorting());
  distribute();
}

loadExercises();
