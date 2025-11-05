const words = [
  { word: "flower", hint: "It blooms and smells nice" },
  { word: "glitter", hint: "Shiny stuff in glam!" },
  { word: "lipstick", hint: "Goes on lips, very glam" },
  { word: "mirror", hint: "You look into it" },
  { word: "perfume", hint: "Smells divine" },
  { word: "sparkle", hint: "What glam is all about!" }
];

let selectedWord, hint, displayWord, wrongAttempts;
const maxAttempts = 6;
const bodyParts = ["head", "body", "left-arm", "right-arm", "left-leg", "right-leg"];

const wordDisplay = document.getElementById("wordDisplay");
const keyboard = document.getElementById("keyboard");
const hintDisplay = document.getElementById("hintDisplay");
const hangmanState = document.getElementById("hangmanState");
const resetButton = document.getElementById("resetButton");
const figure = document.querySelector('.hangman-figure');

function initGame() {
  const random = words[Math.floor(Math.random() * words.length)];
  selectedWord = random.word.toUpperCase();
  hint = random.hint;
  displayWord = Array(selectedWord.length).fill("_");
  wrongAttempts = 0;

  wordDisplay.textContent = displayWord.join(" ");
  hintDisplay.textContent = `Hint: ${hint}`;
  hangmanState.textContent = "";

  // Clear figure
  bodyParts.forEach(part => {
    const el = document.getElementById(part);
    el.style.display = "none";
    el.style.opacity = 0;
  });

  // Remove old blood drop if any
  const oldBlood = document.querySelector(".blood-drop");
  if (oldBlood) oldBlood.remove();

  // Reset keyboard
  keyboard.innerHTML = "";
  for (let i = 65; i <= 90; i++) {
    const letterBtn = document.createElement("button");
    letterBtn.textContent = String.fromCharCode(i);
    letterBtn.className = "letter-btn";
    letterBtn.addEventListener("click", () => handleGuess(letterBtn));
    keyboard.appendChild(letterBtn);
  }
}

function handleGuess(button) {
  const letter = button.textContent;
  button.disabled = true;

  if (selectedWord.includes(letter)) {
    [...selectedWord].forEach((char, i) => {
      if (char === letter) {
        displayWord[i] = letter;
      }
    });
    wordDisplay.textContent = displayWord.join(" ");
  } else {
    const part = document.getElementById(bodyParts[wrongAttempts]);
    part.style.display = "block";
    part.style.animation = "fadeIn 0.8s forwards ease-out";

    // Add shake animation
    figure.classList.add("shake");
    setTimeout(() => figure.classList.remove("shake"), 500);

    wrongAttempts++;

    if (wrongAttempts === maxAttempts) {
      showBloodDrop();
      hangmanState.textContent = `💀 You lost! The word was: ${selectedWord}`;
      disableKeyboard();
      revealRemainingParts();
      return; // prevent double message
    }
  }

  // Win condition
  if (!displayWord.includes("_")) {
    hangmanState.textContent = "🎉 You won!";
    disableKeyboard();

    // Save score only when the player wins
    const playerName = localStorage.getItem("glamHangmanUsername") || "Anonymous";

    const playerScore = {
      name: playerName,
      word: selectedWord,
      time: new Date().toLocaleString()
    };

    let scores = JSON.parse(localStorage.getItem("glamHangmanScores")) || [];
    scores.unshift(playerScore); // Add new score at the top
    scores = scores.slice(0, 5); // Keep only top 5
    localStorage.setItem("glamHangmanScores", JSON.stringify(scores));
  }
}

function showBloodDrop() {
  const drop = document.createElement("div");
  drop.classList.add("blood-drop");
  figure.appendChild(drop);
}

function disableKeyboard() {
  const buttons = keyboard.querySelectorAll("button");
  buttons.forEach(btn => (btn.disabled = true));
}

function revealRemainingParts() {
  for (let i = wrongAttempts; i < maxAttempts; i++) {
    const part = document.getElementById(bodyParts[i]);
    part.style.display = "block";
    part.style.animation = "fadeIn 0.8s forwards ease-out";
  }
}

resetButton.addEventListener("click", initGame);

// Start game on load
window.addEventListener("DOMContentLoaded", initGame);
