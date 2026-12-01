import "/Js/theme.js";

const menuDrop = document.querySelector(".menu-drop");
const dropBack = document.querySelector(".dropBack");
const navDrop = document.querySelector(".nav-drop");

const navMonth = document.getElementById("navMonth");
const NavDay = document.getElementById("NavDay");
const time = document.querySelector(".time");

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
