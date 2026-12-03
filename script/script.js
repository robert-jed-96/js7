// DOM Elements (Ensure these IDs match your starter HTML/JS)
const word = document.getElementById('word');
const text = document.getElementById('text');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const endgameEl = document.getElementById('end-game-container');
const settingsBtn = document.getElementById('settings-btn');
const settings = document.getElementById('settings');
const settingsForm = document.getElementById('settings-form');
const difficultySelect = document.getElementById('difficulty');

// Example words array (Use the one provided in your starter code)
const words = ['sigh', 'tense', 'airplane', 'ball', 'pies', 'juice', 'warlike', 'bad', 'north', 'dependent', 'steer', 'silver', 'highfalutin', 'superficial', 'quince', 'eight', 'feeble', 'admit', 'drag', 'loving'];

// Game State Variables
let randomWord;
let score = 0;
let time = 10;
let difficulty = 'medium';

// Focus on text input on start
text.focus();

// ==========================================
// PART 1: Word Generation, Score & Typing
// ==========================================

// 1. Update the "word" element with a random item from the words array
function addWordToDOM() {
  randomWord = words[Math.floor(Math.random() * words.length)];
  word.innerText = randomWord;
}

// 2. Increment score by +1
function updateScore() {
  score++;
  scoreEl.innerText = score;
}

// Initialize the first word
addWordToDOM();

// 3. Event listener for typing in the "text" element
text.addEventListener('input', (e) => {
  const insertedText = e.target.value;

  if (insertedText === randomWord) {
    updateScore();
    addWordToDOM();
    
    // Increment time by 5 seconds (or adjust based on difficulty in Part 3)
    if (difficulty === 'hard') {
      time += 2;
    } else if (difficulty === 'medium') {
      time += 3;
    } else {
      time += 5; // Default/Easy requirement from Part 1
    }
    
    updateTime();
    e.target.value = ''; // Reset input to empty string
  }
});

// ==========================================
// PART 2: Timer & Game Over
// ==========================================

// Start counting down every 1 second (1000ms)
const timeInterval = setInterval(updateTime, 1000);

// 1. Decrement -1 from timer and stop at zero
function updateTime() {
  time--;
  timeEl.innerText = time + 's';

  if (time === 0) {
    clearInterval(timeInterval);
    gameOver();
  }
}

// 2. Display the end-game-container once timer hits zero
function gameOver() {
  endgameEl.innerHTML = `
    <h1>Time ran out</h1>
    <p>Your final score is ${score}</p>
    <button onclick="location.reload()">Reload</button>
  `;
  
  // Change styling from display: none to display: flex (or block)
  endgameEl.style.display = 'flex';
}

// ==========================================
// PART 3 (OPTIONAL): Settings & Difficulty
// ==========================================

// 1. Hide/toggle settings bar when settings button is clicked
settingsBtn.addEventListener('click', () => {
  settings.classList.toggle('hide');
});

// 2. Change difficulty when form selection changes
settingsForm.addEventListener('change', (e) => {
  difficulty = e.target.value;
});
