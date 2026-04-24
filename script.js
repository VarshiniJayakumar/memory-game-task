document.addEventListener('DOMContentLoaded', () => {
    const gameBoard = document.getElementById('game-board');
    const restartBtn = document.getElementById('restart-btn');
    const movesDisplay = document.getElementById('moves');

    const cardSymbols = ['🍎', '🍌', '🍒', '🍇', '🍉', '🍓', '🥝', '🍍'];
    let cards = [];
    let hasFlippedCard = false;
    let lockBoard = false;
    let firstCard, secondCard;
    let moves = 0;
    let matchedPairs = 0;

    // Initialize Game
    function initGame() {
        // Create pairs and shuffle
        cards = [...cardSymbols, ...cardSymbols];
        shuffleCards(cards);

        // Reset state
        gameBoard.innerHTML = '';
        hasFlippedCard = false;
        lockBoard = false;
        firstCard = null;
        secondCard = null;
        moves = 0;
        matchedPairs = 0;
        updateMoves();

        // Create card elements
        cards.forEach((symbol) => {
            const cardElement = createCardElement(symbol);
            gameBoard.appendChild(cardElement);
        });
    }

    // Shuffle Array using Fisher-Yates algorithm
    function shuffleCards(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    // Create a card DOM element
    function createCardElement(symbol) {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;

        const cardFront = document.createElement('div');
        cardFront.classList.add('card-face', 'card-front');
        cardFront.textContent = symbol; // This is the side revealed when flipped

        const cardBack = document.createElement('div');
        cardBack.classList.add('card-face', 'card-back');
        cardBack.innerHTML = '?'; // Default back design

        card.appendChild(cardFront);
        card.appendChild(cardBack);

        card.addEventListener('click', flipCard);

        return card;
    }

    // Handle card flip
    function flipCard() {
        if (lockBoard) return;
        if (this === firstCard) return; // Prevent clicking the same card twice

        this.classList.add('flipped');

        if (!hasFlippedCard) {
            // First click
            hasFlippedCard = true;
            firstCard = this;
            return;
        }

        // Second click
        secondCard = this;
        incrementMoves();
        checkForMatch();
    }

    // Check if the two flipped cards match
    function checkForMatch() {
        let isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

        isMatch ? disableCards() : unflipCards();
    }

    // If match, keep them face up and disable clicks
    function disableCards() {
        firstCard.removeEventListener('click', flipCard);
        secondCard.removeEventListener('click', flipCard);

        firstCard.classList.add('matched');
        secondCard.classList.add('matched');

        matchedPairs++;
        if (matchedPairs === cardSymbols.length) {
            setTimeout(() => {
                alert(`Congratulations! You won in ${moves} moves!`);
            }, 500);
        }

        resetBoard();
    }

    // If no match, unflip cards after a delay
    function unflipCards() {
        lockBoard = true; // Prevent clicking other cards while unflipping

        setTimeout(() => {
            firstCard.classList.remove('flipped');
            secondCard.classList.remove('flipped');

            resetBoard();
        }, 1000);
    }

    // Reset board state variables
    function resetBoard() {
        [hasFlippedCard, lockBoard] = [false, false];
        [firstCard, secondCard] = [null, null];
    }

    // Increment and update moves
    function incrementMoves() {
        moves++;
        updateMoves();
    }

    function updateMoves() {
        movesDisplay.textContent = moves;
    }

    // Restart game listener
    restartBtn.addEventListener('click', initGame);

    // Start game initially
    initGame();
});
