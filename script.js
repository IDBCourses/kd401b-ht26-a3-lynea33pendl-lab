const link = document.querySelector("#palette");
const button = document.querySelector("#theme");

button.addEventListener("click", function () {
  const dark = link.getAttribute("href") === "darkmode.css";
  link.setAttribute("href", dark ? "style.css" : "darkmode.css");
  button.textContent = dark ? "Dark mode" : "Light mode";
});
