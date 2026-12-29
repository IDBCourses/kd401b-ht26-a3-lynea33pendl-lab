const link = document.querySelector("#palette");
const button = document.querySelector("#theme");

button.addEventListener("click", function () {
  const dark = link.getAttribute("href") === "darkmode.css";
  link.setAttribute("href", dark ? "style.css" : "darkmode.css");
  button.textContent = dark ? "Dark mode" : "Light mode";
});
const readingMode = document.querySelector("#reading-mode");
const readingButton = document.querySelector("#reading-mode-button");

readingButton.addEventListener("click", function () {
  readingMode.disabled = !readingMode.disabled;

  readingButton.textContent = readingMode.disabled
    ? "Reading mode"
    : "Normal mode";
});
