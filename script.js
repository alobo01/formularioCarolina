const screens = [...document.querySelectorAll("[data-screen]")];
const navTabs = [...document.querySelectorAll("[data-nav]")];
const startButton = document.querySelector("#start-button");
const ticketsButton = document.querySelector("#tickets-button");
const restartButton = document.querySelector("#restart-button");
const foodStage = document.querySelector("#food-stage");
const stageHint = document.querySelector("#stage-hint");
const runawayOptions = [...document.querySelectorAll(".runaway")];
const sushiOption = document.querySelector(".food-option--sushi");

// Challenge elements
const balanceForm = document.querySelector("#balance-form");
const balanceInput = document.querySelector("#balance-input");
const balanceFeedback = document.querySelector("#balance-feedback");

const crucigramaForm = document.querySelector("#crucigrama-form");
const crucigramaInput = document.querySelector("#crucigrama-input");
const crucigramaFeedback = document.querySelector("#crucigrama-feedback");

const fotosForm = document.querySelector("#fotos-form");
const fotosInput = document.querySelector("#fotos-input");
const fotosFeedback = document.querySelector("#fotos-feedback");
const finalResolutionBox = document.querySelector("#final-resolution-box");

// Error message pool
const errorMessages = [
  "Respuesta no validada. Revise la documentación intervenida.",
  "El sistema no acepta intuiciones sin soporte probatorio.",
  "Intento registrado. No se impondrá sanción, de momento."
];

let errorIndex = 0;
function getNextErrorMessage() {
  const msg = errorMessages[errorIndex % errorMessages.length];
  errorIndex++;
  return msg;
}

function normalizeText(text) {
  return text
    .trim()
    .toUpperCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function navigateTo(name) {
  screens.forEach((screen) => {
    const isVisible = screen.dataset.screen === name;
    screen.hidden = !isVisible;
    screen.classList.toggle("screen--active", isVisible);
  });

  navTabs.forEach((tab) => {
    const isActive = tab.dataset.nav === name;
    tab.classList.toggle("nav-tab--active", isActive);
  });

  // Update URL search param
  const url = new URL(window.location.href);
  if (["balance", "crucigrama", "fotos"].includes(name)) {
    url.searchParams.set("page", name);
  } else {
    url.searchParams.delete("page");
  }
  window.history.pushState({}, "", url.toString());

  document.querySelector("#form-card").scrollIntoView({ behavior: "smooth", block: "start" });
}

// Navigation Tab Listeners
navTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    navigateTo(tab.dataset.nav);
  });
});

// Original Flow Event Listeners
if (startButton) {
  startButton.addEventListener("click", () => navigateTo("food"));
}

if (ticketsButton) {
  ticketsButton.addEventListener("click", () => navigateTo("finish"));
}

if (restartButton) {
  restartButton.addEventListener("click", () => navigateTo("intro"));
}

function moveOption(option) {
  if (!foodStage) return;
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
  if (stageHint) {
    stageHint.textContent = `${option.textContent} ha salido corriendo. Qué poca seriedad.`;
  }
}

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

if (sushiOption) {
  sushiOption.addEventListener("click", () => {
    if (stageHint) {
      stageHint.textContent = "Elección impecable. El sushi y yo estamos orgullosos.";
    }
    window.setTimeout(() => navigateTo("afternoon"), 650);
  });
}

// Balance Validation
if (balanceForm) {
  balanceForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = balanceInput.value.trim();
    balanceFeedback.className = "feedback-area feedback-area--visible";

    if (val === "5") {
      balanceFeedback.className = "feedback-area feedback-area--visible feedback-area--success";
      balanceFeedback.innerHTML = `
        <div style="font-size: 1.25rem; font-weight: 700; color: #7a0019; margin-bottom: 8px;">
          por el culo te la hinco xD
        </div>
        <div style="margin-bottom: 12px; color: #2d2932; font-weight: 600; font-size: 0.95rem;">
          Enhorabuena, puedes pasar a la segunda prueba: abre el sobre número 2
        </div>
        <div style="font-size: 0.82rem; color: #555; margin-bottom: 14px; font-weight: 400; line-height: 1.6;">
          Regularización completada. Resultado de regularización: 5.<br />
          El balance cuadra y RENFE queda bajo sospecha de haberse tomado demasiadas licencias ferroviarias.
        </div>
        <button type="button" class="primary-button" onclick="navigateTo('crucigrama')">
          Pasar a la Prueba 2 (Sobre nº 2) →
        </button>
      `;
    } else {
      balanceFeedback.className = "feedback-area feedback-area--visible feedback-area--error";
      balanceFeedback.textContent = getNextErrorMessage();
    }
  });
}

// Crucigrama Validation
if (crucigramaForm) {
  crucigramaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = normalizeText(crucigramaInput.value);
    crucigramaFeedback.className = "feedback-area feedback-area--visible";

    if (val === "INSPECTORINA") {
      crucigramaFeedback.className = "feedback-area feedback-area--visible feedback-area--success";
      crucigramaFeedback.innerHTML = `
        <div style="font-size: 1.1rem; font-weight: 700; color: #1e5e2b; margin-bottom: 8px;">
          Clave tributaria validada. Nivel de inspectorina confirmado.
        </div>
        <div style="margin-bottom: 14px; color: #2d2932; font-weight: 600; font-size: 0.95rem;">
          Enhorabuena, puedes pasar a la tercera prueba: abre el sobre número 3
        </div>
        <button type="button" class="primary-button" onclick="navigateTo('fotos')">
          Pasar a la Prueba 3 (Sobre nº 3) →
        </button>
      `;
    } else {
      crucigramaFeedback.className = "feedback-area feedback-area--visible feedback-area--error";
      crucigramaFeedback.textContent = getNextErrorMessage();
    }
  });
}

// Fotos Validation
if (fotosForm) {
  fotosForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = normalizeText(fotosInput.value);
    fotosFeedback.className = "feedback-area feedback-area--visible";

    if (val === "ATOCHA") {
      fotosFeedback.className = "feedback-area feedback-area--visible feedback-area--success";
      fotosFeedback.innerHTML = `
        <div style="font-size: 1.1rem; font-weight: 700; color: #1e5e2b; margin-bottom: 8px;">
          Archivo gráfico reconstruido. Destino identificado: ATOCHA.
        </div>
      `;
      if (finalResolutionBox) {
        finalResolutionBox.hidden = false;
        finalResolutionBox.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      fotosFeedback.className = "feedback-area feedback-area--visible feedback-area--error";
      fotosFeedback.textContent = getNextErrorMessage();
      if (finalResolutionBox) {
        finalResolutionBox.hidden = true;
      }
    }
  });
}

// Initial Page Load Handler based on URL parameters
window.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const pageParam = params.get("page");
  if (pageParam && ["balance", "crucigrama", "fotos"].includes(pageParam)) {
    navigateTo(pageParam);
  }
});
