const IMG_BASE =
  "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/";
let Exercise = [];

let params = new URLSearchParams(window.location.search);

function product() {
  let productId = params.get("id");
  let newProduct = Exercise.find((f) => f.id === productId);
  console.log(newProduct);
}

async function loadExercises() {
  let response = await fetch("/Data/Exercise.json");
  Exercise = await response.json();
  product();
}

loadExercises();
