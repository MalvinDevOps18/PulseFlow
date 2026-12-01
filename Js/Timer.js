const IMG_BASE =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
let Exercise = [];
let totalSeconds;
let timer = null;
let timeLeft;

const display = document.querySelector(".display");

let params = new URLSearchParams(window.location.search);

function product() {
  let productId = params.get("id");
  let productTime = Number(params.get("time")) || 20;
  let productKcal = params.get("kcal");
  let newProduct = Exercise.find((f) => f.id === productId);
  totalSeconds = productTime * 60;
  console.log(newProduct, totalSeconds, productKcal);
  return newProduct;
}

function timeConversion(totalSecs) {
  const minutes = Math.floor(totalSecs / 60);
  const seconds = totalSecs % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function intervalRate() {
  if (timer) return;

  if (timeLeft == null) timeLeft = totalSeconds;
  let now = Date.now() + timeLeft * 1000;
  const clock = document.querySelector(".timerContents h1");

  timer = setInterval(() => {
    let difference = Math.ceil((now - Date.now()) / 1000);
    let remaining = Math.max(difference, 0);
    timeLeft = remaining;
    clock.textContent = timeConversion(remaining);
    timeConversion(remaining);
    updateProgress();

    if (remaining <= 0) {
      clearInterval(timer);
      timer = null;
      document.querySelector(".resume p").textContent = "Finished";
      document.querySelector(".resume div").innerHTML =
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"/>
    </svg>`;
    }
  }, 250);
}

function updateDashes() {
  const dashes = document.querySelectorAll(".dash");

  let left = timeLeft;
  if (left == null) left = totalSeconds; // timer hasn't started yet

  const progress = (totalSeconds - left) / totalSeconds; // 0 to 1
  const filled = progress * dashes.length; // 0 to 6

  dashes.forEach((dash, i) => {
    dash.classList.remove("done", "half");

    if (filled >= i + 1) {
      dash.classList.add("done");
    } else if (filled >= i + 0.5) {
      dash.classList.add("half");
    }
  });
}

function updateProgress() {
  const timerCircle = document.querySelector(".timerCircle");

  let progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  timerCircle.style.background = `conic-gradient(var(--PRIMARY2) ${progress}%, var(--DATE-BG) 0)`;
  updateDashes();
}

function pause() {
  clearInterval(timer);
  timer = null;
  updateProgress();
}

function resetClick() {
  clearInterval(timer);
  timer = null;
  timeLeft = totalSeconds;
  updateProgress();
}

function stopClicked() {
  clearInterval(timer);
  timer = null;
  timeLeft = 0;
  updateProgress();
}

function fadeSwap(el, update) {
  el.classList.add("fade-out");
  setTimeout(() => {
    update();
    el.classList.remove("fade-out");
  }, 400);
}

function intructionsSwitch(index) {
  const p = document.querySelector(".instructions p");
  let counter = 0;

  setInterval(() => {
    counter++;
    if (counter >= index.length) {
      counter = 0;
    }
    fadeSwap(p, () => {
      p.textContent = index[counter];
    });
  }, 6000);
}

function imageSwitch(index, base = "") {
  const image = document.querySelector(".backgroundImage img");
  let counter = 0;

  setInterval(() => {
    counter++;
    if (counter >= index.length) {
      counter = 0;
    }

    image.src = base + index[counter];
  }, 3000);
}

function distributing() {
  let ex = product();
  display.innerHTML = `
       <aside>
        <div class="backgroundImage">
          <img src="${IMG_BASE + ex.images[0]}" alt="${ex.name}" />
        </div>
        <div class="back"></div>
        <div class="instructions">
          <h3>instructions</h3>
          <p>
          ${ex.instructions[0]}
          </p>
        </div>
      </aside>
      <main>
      <div class="backClick">
      <p>Back to worokouts</p>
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
            d="M6 13h8.09l-3.3 3.29 1.42 1.42 5.7-5.71-5.7-5.71-1.42 1.42 3.3 3.29H6z"
          ></path>
        </svg>
      </div>
    </div>
        <div class="header">
          <h2>${ex.name}</h2>
          <div class="para">
            <p>Keep your body straight.</p>
          </div>
        </div>
        <div class="timerCircle">
          <div class="timerContents">
            <small>${ex.mechanic === "compound" ? "Gym" : "Home"}</small>
            <h1>${timeConversion(totalSeconds)}</h1>
            <p><span>seconds</span> left</p>
          </div>
        </div>
        <div class="buttons">
          <div class="intervals reset">
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
                <path
                  d="M88 256L232 256C241.7 256 250.5 250.2 254.2 241.2C257.9 232.2 255.9 221.9 249 215L202.3 168.3C277.6 109.7 386.6 115 455.8 184.2C530.8 259.2 530.8 380.7 455.8 455.7C380.8 530.7 259.3 530.7 184.3 455.7C174.1 445.5 165.3 434.4 157.9 422.7C148.4 407.8 128.6 403.4 113.7 412.9C98.8 422.4 94.4 442.2 103.9 457.1C113.7 472.7 125.4 487.5 139 501C239 601 401 601 501 501C601 401 601 239 501 139C406.8 44.7 257.3 39.3 156.7 122.8L105 71C98.1 64.2 87.8 62.1 78.8 65.8C69.8 69.5 64 78.3 64 88L64 232C64 245.3 74.7 256 88 256z"
                />
              </svg>
            </div>
            <p>Reset</p>
          </div>
          <div class="resume">
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"/>
    </svg>
            </div>
            <p>Start</p>
          </div>
          <div class="intervals stop">
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.-->
                <path
                  d="M160 96L480 96C515.3 96 544 124.7 544 160L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 160C96 124.7 124.7 96 160 96z"
                />
              </svg>
            </div>
            <p>Stop</p>
          </div>
        </div>
        <div class="workout-progress">
          <div class="dashes">
            <span class="dash done"></span>
            <span class="dash done"></span>
            <span class="dash done"></span>
            <span class="dash half"></span>
            <span class="dash"></span>
            <span class="dash"></span>
          </div>
          <p>${totalSeconds / 60} mins for this workout</p>
        </div>
      </main>`;

  intructionsSwitch(ex.instructions);
  imageSwitch(ex.images, IMG_BASE);
  updateDashes();
}

display.addEventListener("click", function (e) {
  let resume = e.target.closest(".resume");
  let reset = e.target.closest(".reset");
  let stop = e.target.closest(".stop");
  let backClick = e.target.closest(".backClick");

  if (resume) {
    if (timer) {
      pause();
      resume.querySelector("p").textContent = "Resume";
      resume.querySelector("div").innerHTML =
        ` <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"/>
    </svg>`;
    } else {
      intervalRate();
      resume.querySelector("p").textContent = "Pause";
      resume.querySelector("div").innerHTML =
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                <path
                  d="M176 96C149.5 96 128 117.5 128 144L128 496C128 522.5 149.5 544 176 544L240 544C266.5 544 288 522.5 288 496L288 144C288 117.5 266.5 96 240 96L176 96zM400 96C373.5 96 352 117.5 352 144L352 496C352 522.5 373.5 544 400 544L464 544C490.5 544 512 522.5 512 496L512 144C512 117.5 490.5 96 464 96L400 96z"
                />
              </svg>`;
    }
  }

  if (reset) {
    resetClick();
    document.querySelector(".timerContents h1").textContent =
      timeConversion(totalSeconds);

    const resumeBtn = document.querySelector(".resume");
    resumeBtn.querySelector("p").textContent = "Start";
    resumeBtn.querySelector("div").innerHTML =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"/>
    </svg>`;
  }

  if (stop) {
    stopClicked();
    document.querySelector(".timerContents h1").textContent =
      timeConversion(timeLeft);

    const resumeBtn = document.querySelector(".resume");
    resumeBtn.querySelector("p").textContent = "Finished";
    resumeBtn.querySelector("div").innerHTML =
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
      <path d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z"/>
    </svg>`;
  }

  if (backClick) {
    window.location.href = `Workout.html`;
  }
});

async function loadExercises() {
  let response = await fetch("/Data/Exercise.json");
  Exercise = await response.json();
  product();
  distributing();
}

loadExercises();
