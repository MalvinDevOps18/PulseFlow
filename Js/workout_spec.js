let params = new URLSearchParams(window.location.search);
const IMG_BASE =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
let Exercise;

const display = document.querySelector(".display");

function main() {
  let newId = params.get("id");
  let newItem = Exercise.find((f) => f.id === newId);
  return newItem;
}

function displayOutput() {
  const ex = main();
  const secondary = ex.secondaryMuscles?.[0];
  const equipment = ex.equipment;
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
              <h4>${ex.force}</h4>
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
              <p>Add to Routine</p>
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

display.addEventListener("click", function (e) {
  const thumb = e.target.closest(".thumb");
  if (!thumb) {
    return;
  }
  const smallImage = thumb.querySelector("img");
  console.log(smallImage);

  let currentIMG = display.querySelector(".currentIMG");
  currentIMG.src = smallImage.src;

  const switchImg = display.querySelectorAll(".thumb");
  switchImg.forEach((s) => {
    s.classList.remove("active");
  });
  thumb.classList.add("active");
});

display.addEventListener("click", function (e) {});

async function loadExercises() {
  let Response = await fetch("/Data/Exercise.json");
  Exercise = await Response.json();
  console.log(Exercise);
  displayOutput();
}

loadExercises();
