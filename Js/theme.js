const THEME_KEY = "theme";
const modeSelector = document.querySelector(".mode-selector");

function getSavedTheme() {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

function applyTheme(isDay) {
  document.documentElement.classList.toggle("day-mode", isDay);
  if (modeSelector) modeSelector.classList.toggle("active", isDay);
}

applyTheme(getSavedTheme() === "day");

if (modeSelector) {
  modeSelector.addEventListener("click", function () {
    const isDay = !document.documentElement.classList.contains("day-mode");
    applyTheme(isDay);
    saveTheme(isDay ? "day" : "night");
  });
}

window.addEventListener("pageshow", function () {
  applyTheme(getSavedTheme() === "day");
});
