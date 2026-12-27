/* =========================================================
 * Question 1: JS Function to Check Even or Odd Numbers
 * Topics: Functions, Variables, Conditionals, Arrays, Loops
 * ========================================================= */
function checkEvenOrOdd(num) {
  if (typeof num !== "number" || Number.isNaN(num) || !Number.isInteger(num)) {
    return null;
  }
  return num % 2 === 0 ? "Even" : "Odd";
}

const evenOddForm = document.getElementById("evenOddForm");
const numberInput = document.getElementById("numberInput");
const evenOddResult = document.getElementById("evenOddResult");
const sampleArrayList = document.getElementById("sampleArrayList");

evenOddForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const rawValue = numberInput.value.trim();

  if (rawValue === "") {
    evenOddResult.textContent = "Please enter a whole number.";
    evenOddResult.className = "result-box error";
    numberInput.focus();
    return;
  }

  const parsed = Number(rawValue);
  const verdict = checkEvenOrOdd(parsed);

  if (verdict === null) {
    evenOddResult.textContent = "Please enter a valid integer (no decimals).";
    evenOddResult.className = "result-box error";
    return;
  }

  evenOddResult.textContent = `${parsed} is an ${verdict} number.`;
  evenOddResult.className = `result-box ${verdict.toLowerCase()}`;
});

// Demonstrate loop + array with sample numbers
const sampleNumbers = [-7, 0, 3, 8, 15, 22, 49];
for (let i = 0; i < sampleNumbers.length; i++) {
  const value = sampleNumbers[i];
  const type = checkEvenOrOdd(value);
  const chip = document.createElement("span");
  chip.className = `chip ${type.toLowerCase()}`;
  chip.textContent = `${value}: ${type}`;
  sampleArrayList.appendChild(chip);
}

/* =========================================================
 * Question 2: Button That Changes Color on Click
 * Topics: Arrays, Events, DOM Manipulation
 * ========================================================= */
const colorPalette = [
  { name: "Royal Blue", hex: "#2563eb" },
  { name: "Emerald", hex: "#059669" },
  { name: "Violet", hex: "#7c3aed" },
  { name: "Coral Red", hex: "#e11d48" },
  { name: "Amber", hex: "#d97706" },
  { name: "Teal", hex: "#0d9488" },
  { name: "Indigo", hex: "#4f46e5" },
  { name: "Slate", hex: "#334155" },
];

let currentColorIndex = 0;
let clickCount = 0;

const colorChangeBtn = document.getElementById("colorChangeBtn");
const currentColorText = document.getElementById("currentColorText");
const clickCountEl = document.getElementById("clickCount");
const colorHistoryEl = document.getElementById("colorHistory");

function addColorSwatch(hex, name) {
  const swatch = document.createElement("span");
  swatch.className = "swatch";
  swatch.style.backgroundColor = hex;
  swatch.title = `${name} (${hex})`;
  colorHistoryEl.appendChild(swatch);

  // Keep only the latest 10 swatches
  while (colorHistoryEl.children.length > 10) {
    colorHistoryEl.removeChild(colorHistoryEl.firstElementChild);
  }
}

addColorSwatch(colorPalette[0].hex, colorPalette[0].name);

colorChangeBtn.addEventListener("click", () => {
  currentColorIndex = (currentColorIndex + 1) % colorPalette.length;
  clickCount += 1;

  const nextColor = colorPalette[currentColorIndex];
  colorChangeBtn.style.backgroundColor = nextColor.hex;
  currentColorText.textContent = `${nextColor.hex} (${nextColor.name})`;
  clickCountEl.textContent = String(clickCount);
  addColorSwatch(nextColor.hex, nextColor.name);
});

/* =========================================================
 * Question 3: Simple Calculator Using HTML + JS
 * Topics: Functions, Switch/Conditionals, State, Events
 * ========================================================= */
const calcExpressionEl = document.getElementById("calcExpression");
const calcOutputEl = document.getElementById("calcOutput");
const calcKeys = document.querySelector(".calc-keys");

let currentInput = "0";
let previousInput = "";
let selectedOperator = null;
let shouldResetInput = false;

const OPERATOR_SYMBOLS = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
  "%": "%",
};

function updateCalculatorDisplay() {
  if (selectedOperator && previousInput !== "") {
    calcExpressionEl.textContent = `${previousInput} ${OPERATOR_SYMBOLS[selectedOperator]}`;
  } else {
    calcExpressionEl.textContent = "";
  }
  calcOutputEl.textContent = currentInput;
}

function calculate(a, b, operator) {
  switch (operator) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      if (b === 0) return "Cannot divide by 0";
      return a / b;
    case "%":
      if (b === 0) return "Cannot divide by 0";
      return a % b;
    default:
      return b;
  }
}

function formatCalcNumber(value) {
  if (typeof value === "string") return value;
  // Avoid floating-point noise like 0.1 + 0.2 = 0.30000000000000004
  return String(Number(value.toPrecision(12)));
}

function handleDigit(digit) {
  if (currentInput === "Cannot divide by 0") {
    currentInput = "0";
  }

  if (shouldResetInput) {
    currentInput = digit === "." ? "0." : digit;
    shouldResetInput = false;
    updateCalculatorDisplay();
    return;
  }

  if (digit === "." && currentInput.includes(".")) return;
  if (currentInput === "0" && digit !== ".") {
    currentInput = digit;
  } else {
    currentInput += digit;
  }
  updateCalculatorDisplay();
}

function handleOperator(operator) {
  if (currentInput === "Cannot divide by 0") return;

  if (selectedOperator && !shouldResetInput) {
    const result = calculate(Number(previousInput), Number(currentInput), selectedOperator);
    currentInput = formatCalcNumber(result);
    if (currentInput === "Cannot divide by 0") {
      previousInput = "";
      selectedOperator = null;
      shouldResetInput = true;
      updateCalculatorDisplay();
      return;
    }
  }

  previousInput = currentInput;
  selectedOperator = operator;
  shouldResetInput = true;
  updateCalculatorDisplay();
}

function handleEquals() {
  if (!selectedOperator || previousInput === "") return;

  const left = Number(previousInput);
  const right = Number(currentInput);
  const exprText = `${previousInput} ${OPERATOR_SYMBOLS[selectedOperator]} ${currentInput} =`;
  const result = calculate(left, right, selectedOperator);

  currentInput = formatCalcNumber(result);
  previousInput = "";
  selectedOperator = null;
  shouldResetInput = true;

  calcExpressionEl.textContent = exprText;
  calcOutputEl.textContent = currentInput;
}

function handleClear() {
  currentInput = "0";
  previousInput = "";
  selectedOperator = null;
  shouldResetInput = false;
  updateCalculatorDisplay();
}

function handleBackspace() {
  if (shouldResetInput || currentInput === "Cannot divide by 0") {
    handleClear();
    return;
  }
  currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
  updateCalculatorDisplay();
}

calcKeys.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const action = button.dataset.action;
  const value = button.dataset.value;

  if (action === "clear") {
    handleClear();
  } else if (action === "backspace") {
    handleBackspace();
  } else if (action === "equals") {
    handleEquals();
  } else if (value && Object.prototype.hasOwnProperty.call(OPERATOR_SYMBOLS, value)) {
    handleOperator(value);
  } else if (value) {
    handleDigit(value);
  }
});

// Optional keyboard support when not typing in another input
document.addEventListener("keydown", (event) => {
  if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") return;

  const key = event.key;
  if (/^[0-9.]$/.test(key)) {
    handleDigit(key);
  } else if (Object.prototype.hasOwnProperty.call(OPERATOR_SYMBOLS, key)) {
    handleOperator(key);
  } else if (key === "Enter" || key === "=") {
    handleEquals();
  } else if (key === "Backspace") {
    handleBackspace();
  } else if (key === "Escape") {
    handleClear();
  }
});

/* =========================================================
 * Question 4: Display Today's Date Dynamically
 * Topics: Date Object, Arrays, DOM Manipulation, Timers
 * ========================================================= */
const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const dayOfWeekEl = document.getElementById("dayOfWeek");
const fullDateEl = document.getElementById("fullDate");
const liveClockEl = document.getElementById("liveClock");
const shortDateEl = document.getElementById("shortDate");
const dayOfYearEl = document.getElementById("dayOfYear");
const timeZoneEl = document.getElementById("timeZone");

function getDayOfYear(date) {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diffMs = date - startOfYear;
  const oneDayMs = 1000 * 60 * 60 * 24;
  return Math.floor(diffMs / oneDayMs);
}

function padTwo(value) {
  return String(value).padStart(2, "0");
}

function updateDateAndTime() {
  const now = new Date();
  const dayName = DAYS[now.getDay()];
  const monthName = MONTHS[now.getMonth()];
  const dayNum = now.getDate();
  const year = now.getFullYear();

  dayOfWeekEl.textContent = dayName;
  fullDateEl.textContent = `${monthName} ${dayNum}, ${year}`;
  liveClockEl.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  shortDateEl.textContent = `${padTwo(dayNum)}/${padTwo(now.getMonth() + 1)}/${year}`;
  dayOfYearEl.textContent = `Day ${getDayOfYear(now)}`;
  timeZoneEl.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local";
}

updateDateAndTime();
setInterval(updateDateAndTime, 1000);
