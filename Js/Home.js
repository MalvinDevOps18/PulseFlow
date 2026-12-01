import "/Js/theme.js";
const navDrop = document.querySelector(".nav-drop");
const menuDrop = document.querySelector(".menu-drop");
const dropBack = document.querySelector(".dropBack");
const cat = document.querySelector(".cat");
const thirdContainer = document.querySelector(".thirdContainer");
const group = document.querySelectorAll(".group");
const moveButtons = document.querySelector(".section-change .move-buttons");

const amount = document.querySelector(".amount");
const percent = document.querySelector(".percent");
const average = document.querySelector(".average");
const duration = document.querySelector(".duration");
const statCard = document.querySelector(".stats-card");

const navMonth = document.getElementById("navMonth");
const NavDay = document.getElementById("NavDay");
const time = document.querySelector(".time");

let count = 0;
let timer = null;

const reviews = document.querySelector(".reviews");
const testimonials = [
  {
    id: 1,
    testimonial:
      "I used to skip workouts because I neverNavDayat to do when I got to the gym. The exercise library changed that. I pick a category, follow the moves, and I'm done in 40 minutes.",
    name: "Gaspard Carter",
    work: "Software Engineer",
    placeOfWorkout: "Commercial gym",
    image: "/Images/gym time.jfif",
    stars: `<svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>`,
  },
  {
    id: 2,
    testimonial:
      "With two kids and a full-time job, I can't get to a gym. The home routines are clear and easy to follow, and I've kept at it for four months now.",
    name: "Emily Thompson",
    work: "Primary School Teacher",
    placeOfWorkout: "Home",
    image: "/Images/pexels-andres-ayrton-6550860.jpg",
    stars: `<svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>`,
  },
  {
    id: 3,
    testimonial:
      "The stretching and plyometrics sections helped me recover faster between runs. I've had fewer niggles this season than in the last three years combined.",
    name: "Joshua Payne",
    work: "Physiotherapist",
    placeOfWorkout: "Outdoor park",
    image: "/Images/download (1).jfif",
    stars: `<svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>`,
  },
  {
    id: 4,
    testimonial:
      "I was nervous about lifting because I didn't want to look like I didn't know what I was doing. Seeing the muscles worked on each card gave me the confidence to start.",
    name: "Amanda Reynolds",
    work: "Graphic Designer",
    placeOfWorkout: "Office gym",
    image: "/Images/pexels-wendell-stoyer-2149012384-35419768.jpg",
    stars: `<svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>`,
  },
  {
    id: 5,
    testimonial:
      "I've had a really good experience using this platform. It's easy to navigate and works smoothly. I'm genuinely impressed with what my brother has built!",
    name: "Freddie Nathan",
    work: "University student",
    placeOfWorkout: "Home",
    image: "/Images/Arched Mirror Selfie Flex.png",
    stars: `
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
              <path
                d="m6.87 14.33-1.83 6.4c-.12.4.03.84.37 1.08.34.25.8.26 1.14.02L12 18.2l5.45 3.63a.99.99 0 0 0 1.14-.02c.34-.25.49-.68.37-1.08l-1.83-6.4 4.54-4.08c.3-.27.41-.69.28-1.06-.13-.38-.47-.64-.87-.68l-5.7-.45-2.47-5.46a.998.998 0 0 0-1.82 0L8.62 8.06l-5.7.45c-.4.03-.74.3-.87.68s-.02.8.28 1.06z"
              ></path>
            </svg>`,
  },
];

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

let counter = 0;

let Exercise = [];
const IMG_BASE =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";

function reviewChange() {
  let t = testimonials[counter];

  reviews.innerHTML = `<div class="image">
          <img src="${t.image}" alt="${t.name}" />
          <div class="imageBack"></div>
        </div>
        <div class="eachReview">
          <small>SUCCESS STORIES</small>
          <div class="stars">
            ${t.stars}
          </div>
          <h1>
            <q>
              ${t.testimonial}
            </q>
          </h1>
          <div class="person">
            <h4>${t.name}</h4>
            <p>${t.work}, ${t.placeOfWorkout}</p>
          </div>
          <div class="move-buttons">
            <div class="left">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <!--Boxicons v3.0.8 https://boxicons.com | License  https://docs.boxicons.com/free-->
                <path
                  d="M11.79 6.29 6.09 12l5.7 5.71 1.42-1.42L9.91 13H18v-2H9.91l3.3-3.29z"
                ></path>
              </svg>
            </div>
            <div class="right">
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
            <p>${String(t.id).padStart(2, "0")}/05</p>
          </div>
        </div>`;
}
reviewChange();

function timeSetting() {
  let actualDate = new Date();
  navMonth.textContent =
    months[actualDate.getMonth()] + " " + actualDate.getDate();
  time.textContent = actualDate.getHours() + ":" + actualDate.getMinutes();
}

timeSetting();

function randomWords() {
  let motivations = [
    "Powerful",
    "Build a Stronger",
    "Rock Solid",
    "Forge a Broader",
    "Sculpt Your",
    "Carve a Defined",
    "Fuel Your",
  ];
  let intake = Math.floor(Math.random() * motivations.length);
  return motivations[intake];
}

function randomMins() {
  const workoutMins = [
    "10 min",
    "15 min",
    "20 min",
    "25 min",
    "30 min",
    "35 min",
    "40 min",
    "45 min",
    "50 min",
    "60 min",
  ];
  let timeIntake = workoutMins[Math.floor(Math.random() * workoutMins.length)];

  return timeIntake;
}

function randomKcals() {
  const workoutKcals = [
    "80 kcal",
    "120 kcal",
    "160 kcal",
    "200 kcal",
    "240 kcal",
    "280 kcal",
    "320 kcal",
    "360 kcal",
    "400 kcal",
    "480 kcal",
  ];
  let kcalIntake =
    workoutKcals[Math.floor(Math.random() * workoutKcals.length)];

  return kcalIntake;
}

function randomId() {
  const newArray = [];

  for (let i = 0; i < 30; i++) {
    let randomaize = Math.floor(Math.random() * Exercise.length);
    let occurance = newArray.some((s) => {
      return s === Exercise[randomaize];
    });

    if (!occurance) {
      newArray.push(Exercise[randomaize]);
    }
  }

  return newArray;
}

reviews.addEventListener("click", function (e) {
  if (e.target.closest(".right")) {
    counter++;
    if (counter >= testimonials.length) {
      counter = 0;
    }
  } else if (e.target.closest(".left")) {
    counter--;
    if (counter < 0) {
      counter = testimonials.length - 1;
    }
  } else {
    return;
  }
  reviewChange();
});

function counting() {
  if (timer !== null) {
    return;
  }

  timer = setInterval(() => {
    count++; // goes 1, 2, 3 ... 100

    amount.textContent = Math.round((500 * count) / 100) + "+";
    percent.textContent = Math.round((95 * count) / 100) + "%";
    average.textContent = ((4.8 * count) / 100).toFixed(1);
    duration.textContent =
      Math.round((10 * count) / 100) + "-" + Math.round((60 * count) / 100);

    if (count === 100) {
      clearInterval(timer);
    }
  }, 15);
}

const statsObserver = new IntersectionObserver(
  function (entries) {
    if (entries[0].isIntersecting) {
      counting();
      statsObserver.disconnect(); // only run once
    }
  },
  { threshold: 0.3 },
);

statsObserver.observe(document.querySelector(".stats"));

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

function mapping() {
  let itemMap = randomId().map((r) => {
    return ` <div class="timeCards" data-id="${r.id}">
          <img
            src="${IMG_BASE + r.images[0]}"
            alt="img"
          />
          <div class="timeBack"></div>
          <div class="time-sections">
            <div class="time-top">
              <div><p>${r.mechanic}</p></div>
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
                <div>${r.primaryMuscles[0]}</div>
                <div>${r.secondaryMuscles[0]}</div>
              </div>
              <div class="second-row">
                <h4>${r.primaryMuscles[0]} Burn</h4>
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
                      <p>${randomMins()}</p>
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
                      <p>${randomKcals()}</p>
                    </div>
                  </div>
                  <div class="level"><p>${r.level}</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>`;
  });
  itemMap = itemMap.join("");
  thirdContainer.innerHTML = itemMap;
}
let id;

thirdContainer.addEventListener("click", function (e) {
  let card = e.target.closest(".timeCards");
  id = card.dataset.id;
  if (!card) {
    return;
  }
  sending();
});

function sending() {
  window.location.href = `workout_spec.html?id=${id}`;
}

const thirdButtons = document.querySelector(
  ".section-change-Third .move-buttons",
);

thirdButtons.addEventListener("click", function (e) {
  const card = thirdContainer.querySelector(".timeCards");
  const step = card.offsetWidth + 24; // one card plus the 1.5rem gap

  if (e.target.closest(".right")) {
    thirdContainer.scrollBy({ left: step, behavior: "smooth" });
  } else if (e.target.closest(".left")) {
    thirdContainer.scrollBy({ left: -step, behavior: "smooth" });
  }
});

const bar = document.querySelector(
  ".section-change-Third .progression-line div",
);

thirdContainer.addEventListener("scroll", function () {
  const seen = thirdContainer.scrollLeft + thirdContainer.clientWidth;
  bar.style.width = (seen / thirdContainer.scrollWidth) * 100 + "%";
});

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
              <p>${randomWords()}</p>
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
  categoriesSelect(Exercise);
  movingRow("strength");
  mapping();
}

loadExercises();

const rollTrack = document.querySelector(".roll-track");

if (rollTrack) {
  const ROLL_EVERY = 3500; // ms between scrolls (the scroll itself takes 0.8s)
  const distinctWords = rollTrack.children.length - 1;
  let rollStep = 0;

  setInterval(() => {
    // after the last scroll, jump back to the start; the copy of
    // "anywhere." makes this invisible
    if (rollStep === distinctWords) {
      rollTrack.classList.add("no-anim");
      rollTrack.style.transform = "translateY(0)";
      void rollTrack.offsetHeight; // lets the browser apply the jump first
      rollTrack.classList.remove("no-anim");
      rollStep = 0;
    }

    rollStep++;
    rollTrack.style.transform = `translateY(-${(rollStep * 100) / rollTrack.children.length}%)`;
  }, ROLL_EVERY);
}
