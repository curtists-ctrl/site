const startBtn = document.getElementById('start-btn');
const rollBtn = document.getElementById('roll-btn');
const rollAgainBtn = document.getElementById('roll-again-btn');
const diceSection = document.getElementById('dice-section');
const messageSection = document.getElementById('message-section');
const dice = document.getElementById('dice');
const message = document.getElementById('message');

const loveNotes = [
  "1.",
  "2.",
  "3.",
  "4.",
  "5.",
  "6."
];

startBtn.addEventListener('click', () => {
  startBtn.style.display = 'none';
  diceSection.classList.remove('hidden');
});

rollBtn.addEventListener('click', rollDice);
rollAgainBtn.addEventListener('click', rollDice);

function rollDice() {
  const randomIndex = Math.floor(Math.random() * loveNotes.length);
  dice.textContent = '🎲';
  dice.style.animation = 'spin 0.6s ease';
  
  setTimeout(() => {
    dice.style.animation = '';
    message.textContent = loveNotes[randomIndex];
    diceSection.classList.add('hidden');
    messageSection.classList.remove('hidden');
  }, 600);
}
