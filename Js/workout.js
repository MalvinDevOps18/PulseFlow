const display = document.querySelector(".display");
const options = document.querySelector(".options");
const selectLabel = document.querySelector(".select > div:first-child p");

display.addEventListener("click", function () {
  openOption();
});

function openOption() {
  options.classList.toggle("active");
  display.classList.toggle("active");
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
  selectLabel.textContent = row.textContent;
});

document.addEventListener("click", function (e) {
  if (!e.target.closest(".select")) closeOption();
});
