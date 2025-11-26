// === إعدادات ===
const clickSound = document.getElementById("clickSound");
const saved = JSON.parse(localStorage.getItem("calcSettings")) || {};
let currentInput = saved.input || "0";
let isAdvanced = saved.mode !== "simple";

// === الآلة الكبيرة ===
const display = document.getElementById("display");
const history = document.getElementById("history");
let shouldResetDisplay = false;

// === الآلة الصغيرة ===
let simpleInput = "0";
const simpleDisplay = document.getElementById("simple-display");

// === تبديل الآلة ===
document.getElementById("toggle-calculator").addEventListener("click", () => {
  isAdvanced = !isAdvanced;
  document.getElementById("advanced-calculator").classList.toggle("active");
  document.getElementById("simple-calculator").classList.toggle("active");
  document.getElementById("toggle-calculator").textContent = isAdvanced
    ? "آلة كبيرة"
    : "آلة صغيرة";
  saveSettings();
});

// === وظائف الكبيرة ===
function playSound() {
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}
function appendToDisplay(v) {
  playSound();
  if (shouldResetDisplay) {
    currentInput = "0";
    shouldResetDisplay = false;
  }
  currentInput = currentInput === "0" && v !== "." ? v : currentInput + v;
  updateDisplay();
}
function clearDisplay() {
  playSound();
  currentInput = "0";
  updateDisplay();
}
function backspace() {
  playSound();
  currentInput = currentInput.slice(0, -1) || "0";
  updateDisplay();
}
function toggleSign() {
  playSound();
  if (currentInput !== "0")
    currentInput = currentInput.startsWith("-")
      ? currentInput.slice(1)
      : "-" + currentInput;
  updateDisplay();
}
function percent() {
  playSound();
  currentInput = (parseFloat(currentInput) / 100).toString();
  updateDisplay();
}
function sqrt() {
  playSound();
  try {
    const n = parseFloat(currentInput);
    if (n < 0) throw 1;
    currentInput = Math.sqrt(n)
      .toFixed(10)
      .replace(/\.?0+$/, "");
    shouldResetDisplay = true;
  } catch {
    showError();
  }
  updateDisplay();
}
function pow2() {
  playSound();
  currentInput = (parseFloat(currentInput) ** 2).toString();
  shouldResetDisplay = true;
  updateDisplay();
}
function pow3() {
  playSound();
  currentInput = (parseFloat(currentInput) ** 3).toString();
  shouldResetDisplay = true;
  updateDisplay();
}
function sin() {
  playSound();
  currentInput = Math.sin(toRad(currentInput))
    .toFixed(10)
    .replace(/\.?0+$/, "");
  shouldResetDisplay = true;
  updateDisplay();
}
function cos() {
  playSound();
  currentInput = Math.cos(toRad(currentInput))
    .toFixed(10)
    .replace(/\.?0+$/, "");
  shouldResetDisplay = true;
  updateDisplay();
}
function tan() {
  playSound();
  currentInput = Math.tan(toRad(currentInput))
    .toFixed(10)
    .replace(/\.?0+$/, "");
  shouldResetDisplay = true;
  updateDisplay();
}
function log() {
  playSound();
  currentInput = Math.log10(parseFloat(currentInput)).toString();
  shouldResetDisplay = true;
  updateDisplay();
}
function ln() {
  playSound();
  currentInput = Math.log(parseFloat(currentInput)).toString();
  shouldResetDisplay = true;
  updateDisplay();
}
function pi() {
  playSound();
  appendToDisplay("3.14159265");
}
function e() {
  playSound();
  appendToDisplay("2.71828183");
}
function toRad(deg) {
  return (deg * Math.PI) / 180;
}

function calculate() {
  playSound();
  try {
    let expr = currentInput
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/−/g, "-")
      .replace(/\+/g, "+")
      .replace(/π/g, "3.14159265")
      .replace(/e/g, "2.71828183");
    let result = Function('"use strict"; return (' + expr + ")")();
    result = parseFloat(result.toFixed(10));
    history.textContent = `${currentInput} = ${result}`;
    currentInput = result.toString();
    shouldResetDisplay = true;
  } catch {
    showError();
  }
  updateDisplay();
}
function showError() {
  currentInput = "خطأ";
  shouldResetDisplay = true;
}
function updateDisplay() {
  display.textContent = currentInput;
}

// === الصغيرة ===
function simpleAppend(v) {
  simpleInput = simpleInput === "0" && v !== "." ? v : simpleInput + v;
  simpleDisplay.textContent = simpleInput;
}
function simpleClear() {
  simpleInput = "0";
  simpleDisplay.textContent = simpleInput;
}
function simpleCalculate() {
  try {
    let expr = simpleInput
      .replace(/÷/g, "/")
      .replace(/×/g, "*")
      .replace(/−/g, "-");
    simpleInput = eval(expr).toString();
  } catch {
    simpleInput = "خطأ";
  }
  simpleDisplay.textContent = simpleInput;
}

// === ربط الأزرار الكبيرة ===
document.querySelectorAll("#advanced-buttons button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const a = btn.dataset.action;
    if (
      ["number", "decimal", "operator", "paren-left", "paren-right"].includes(a)
    )
      appendToDisplay(btn.textContent);
    else if (a === "clear") clearDisplay();
    else if (a === "backspace") backspace();
    else if (a === "toggle-sign") toggleSign();
    else if (a === "percent") percent();
    else if (a === "sqrt") sqrt();
    else if (a === "equals") calculate();
    else if (a === "sin") sin();
    else if (a === "cos") cos();
    else if (a === "tan") tan();
    else if (a === "log") log();
    else if (a === "ln") ln();
    else if (a === "pow2") pow2();
    else if (a === "pow3") pow3();
    else if (a === "pi") pi();
    else if (a === "e") e();
  });
});

// === دورة المودات تلقائية كل 15 ثانية ===
const modes = ["light", "dark", "pink"];
let currentModeIndex = 0;

function changeMode() {
  document.body.classList.remove(...modes);
  currentModeIndex = (currentModeIndex + 1) % modes.length;
  document.body.classList.add(modes[currentModeIndex]);
}
setInterval(changeMode, 15000); // كل 15 ثانية

// === حفظ الإعدادات ===
function saveSettings() {
  localStorage.setItem(
    "calcSettings",
    JSON.stringify({
      input: currentInput,
      history: history.textContent,
      mode: isAdvanced ? "advanced" : "simple",
    })
  );
}
window.addEventListener("beforeunload", saveSettings);

// === تهيئة ===
if (isAdvanced) {
  document.getElementById("advanced-calculator").classList.add("active");
} else {
  document.getElementById("simple-calculator").classList.add("active");
  document.getElementById("toggle-calculator").textContent = "آلة صغيرة";
}
updateDisplay();
