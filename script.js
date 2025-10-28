const generateBtn = document.getElementById('generate-btn');
const userScoreEl = document.getElementById('user-score');
const computerScoreEl = document.getElementById('computer-score');
const userCardImageEl = document.getElementById('user-card-image');
const computerCardImageEl = document.getElementById('computer-card-image');
const playerNameEl = document.getElementById('player-name');
const winnerMessageEl = document.getElementById('winner-message');
const triesCounterEl = document.getElementById('tries-counter');

let userScore = 0;
let computerScore = 0;
const maxTries = 3;
let currentTry = 1;

const cardNominals = {'6': 6, '7': 7, '8': 8, '9': 9, '10': 10,'Валет': 2, 'Дама': 3, 'Король': 4, 'Туз': 11};
const cardNames = Object.keys(cardNominals);

let playerName = prompt("Введіть ваше ім'я:", "Гравець");
if (playerName === null || playerName.trim() === "") {
    playerName = "Гравець";
}
playerNameEl.textContent = playerName;

updateTriesCounter();

function getRandomCard() {
    const randomIndex = Math.floor(Math.random() * cardNames.length);
    const cardName = cardNames[randomIndex];
    const cardValue = cardNominals[cardName];
    return { name: cardName, value: cardValue };
}

function updateCardImage(element, cardName) {
    element.innerHTML = `<img src="img/${cardName}.png" alt="${cardName}" style="max-width:100%; max-height:100%; object-fit:contain;">`;
}


function playGame() {
    if (currentTry > maxTries) {
        return;
    }

    const userCard = getRandomCard();
    const computerCard = getRandomCard();

    updateCardImage(userCardImageEl, userCard.name);
    updateCardImage(computerCardImageEl, computerCard.name);

    if (userCard.value > computerCard.value) {
        userScore++;
        userScoreEl.textContent = userScore;
    } else if (computerCard.value > userCard.value) {
        computerScore++;
        computerScoreEl.textContent = computerScore;
    }

    currentTry++;
    updateTriesCounter();

    if (currentTry > maxTries) {
        determineFinalWinner();
    }
}

function updateTriesCounter() {
    triesCounterEl.textContent = `Спроба ${currentTry} з ${maxTries}`;
}

function determineFinalWinner() {
    generateBtn.disabled = true;

    if (userScore > computerScore) {
        winnerMessageEl.textContent = `Гравець ${playerName} переміг у грі!`;
        winnerMessageEl.style.color = '#388e3c';
    } else if (computerScore > userScore) {
        winnerMessageEl.textContent = "Комп'ютер переміг у грі!";
        winnerMessageEl.style.color = '#d32f2f';
    } else {
        winnerMessageEl.textContent = "Нічия!";
        winnerMessageEl.style.color = '#555555';
    }
}

generateBtn.addEventListener('click', playGame);

updateCardImage(userCardImageEl, 'back');
updateCardImage(computerCardImageEl, 'back');