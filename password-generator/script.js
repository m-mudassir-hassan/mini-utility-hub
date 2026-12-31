// ===== 1. Character sets =====
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+?";

// HTML elements 
const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const lengthSlider = document.getElementById("lengthSlider");
const lengthNumber = document.getElementById("lengthNumber");
const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const strengthText = document.getElementById("strengthText");
const strengthBar = document.getElementById("strengthBar");
const message = document.getElementById("message");
const generateBtn = document.getElementById("generateBtn");

// Secure random number by crypto
function randomNumber(max) {
  const limit = Math.floor(4294967296 / max) * max;
  const array = new Uint32Array(1);
  do {
    crypto.getRandomValues(array);
  } while (array[0] >= limit);
  return array[0] % max;
}

function randomChar(text) {
  return text[randomNumber(text.length)];
}

// Generate password 
function generatePassword() {
  const selected = [];
  if (uppercase.checked) selected.push(UPPER);
  if (lowercase.checked) selected.push(LOWER);
  if (numbers.checked) selected.push(NUMBERS);
  if (symbols.checked) selected.push(SYMBOLS);

  if (selected.length === 0) {
    message.textContent = "Please select at least one option.";
    passwordInput.value = "";
    showStrength(0, 0);
    return;
  }
  message.textContent = "";

  const length = Number(lengthSlider.value);
  const allChars = selected.join("");
  const result = selected.map(randomChar);

  while (result.length < length) {
    result.push(randomChar(allChars));
  }

  for (let i = result.length - 1; i > 0; i--) {
    const j = randomNumber(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  passwordInput.value = result.join("");
  showStrength(length, allChars.length);
}

// ===== 5. Password strength =====
function showStrength(length, poolSize) {
  let score = 0;
  if (poolSize > 0) score = length * Math.log2(poolSize);

  let label = "None";
  if (score >= 100) label = "Very strong";
  else if (score >= 75) label = "Strong";
  else if (score >= 50) label = "Medium";
  else if (score > 0) label = "Weak";

  strengthText.textContent = label;
  strengthBar.style.width = Math.min(score, 100) + "%";
}

// Copy password 
async function copyPassword() {
  if (passwordInput.value === "") return;

  try {
    await navigator.clipboard.writeText(passwordInput.value);
    copyBtn.textContent = "Copied!";
  } catch (error) {
    passwordInput.select();
    copyBtn.textContent = "Press Ctrl+C";
  }

  setTimeout(function () {
    copyBtn.textContent = "Copy";
  }, 1500);
}

//
lengthSlider.addEventListener("input", function () {
  lengthNumber.value = lengthSlider.value;
  generatePassword();
});

lengthNumber.addEventListener("change", function () {
  let value = Math.round(Number(lengthNumber.value));
  if (value < 8) value = 8;
  if (value > 32) value = 32;
  lengthNumber.value = value;
  lengthSlider.value = value;
  generatePassword();
});

[uppercase, lowercase, numbers, symbols].forEach(function (box) {
  box.addEventListener("change", generatePassword);
});

generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

// functon call 
generatePassword();