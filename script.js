const screens = [...document.querySelectorAll("[data-screen]")];
const startButton = document.querySelector("#start-button");
const ticketsButton = document.querySelector("#tickets-button");
const restartButton = document.querySelector("#restart-button");
const foodStage = document.querySelector("#food-stage");
const stageHint = document.querySelector("#stage-hint");
const runawayOptions = [...document.querySelectorAll(".runaway")];
const sushiOption = document.querySelector(".food-option--sushi");

function showScreen(name) {
  screens.forEach((screen) => {
    const isVisible = screen.dataset.screen === name;
    screen.hidden = !isVisible;
    screen.classList.toggle("screen--active", isVisible);
  });
  document.querySelector("#form-card").scrollIntoView({ behavior: "smooth", block: "center" });
}

function moveOption(option) {
  const stageRect = foodStage.getBoundingClientRect();
  const optionWidth = option.offsetWidth;
  const optionHeight = option.offsetHeight;
  const padding = 10;
  const maxLeft = Math.max(padding, stageRect.width - optionWidth - padding);
  const maxTop = Math.max(padding, stageRect.height - optionHeight - padding);
  const nextLeft = Math.round(padding + Math.random() * (maxLeft - padding));
  const nextTop = Math.round(padding + Math.random() * (maxTop - padding));

  option.style.left = `${nextLeft}px`;
  option.style.top = `${nextTop}px`;
  option.style.right = "auto";
  option.style.bottom = "auto";
  option.style.transform = "none";
  stageHint.textContent = `${option.textContent} ha salido corriendo. Qué poca seriedad.`;
}

startButton.addEventListener("click", () => showScreen("food"));
ticketsButton.addEventListener("click", () => showScreen("finish"));
restartButton.addEventListener("click", () => showScreen("intro"));

runawayOptions.forEach((option) => {
  option.addEventListener("pointerenter", () => moveOption(option));
  option.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    moveOption(option);
  });
  option.addEventListener("click", (event) => {
    event.preventDefault();
    moveOption(option);
  });
});

sushiOption.addEventListener("click", () => {
  stageHint.textContent = "Elección impecable. El sushi y yo estamos orgullosos.";
  window.setTimeout(() => showScreen("afternoon"), 650);
});
