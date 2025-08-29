const targetWord = "APPLE"; // Example target word
let attempts = 0;

function submitGuess() {
    const guessInput = document.getElementById('guessInput');
    const guess = guessInput.value.toUpperCase();
    const resultDiv = document.getElementById('result');

    if (guess.length !== 5) {
        alert("Please enter a 5-letter word.");
        return;
    }

    attempts++;
    let result = "";

    for (let i = 0; i < 5; i++) {
        if (guess[i] === targetWord[i]) {
            result += `<span style="color: green;">${guess[i]}</span>`;
        } else if (targetWord.includes(guess[i])) {
            result += `<span style="color: orange;">${guess[i]}</span>`;
        } else {
            result += `<span style="color: gray;">${guess[i]}</span>`;
        }
    }

    resultDiv.innerHTML += `<p>Attempt ${attempts}: ${result}</p>`;
    guessInput.value = '';

    if (guess === targetWord) {
        alert(`Congratulations! You've guessed the word in ${attempts} attempts.`);
        guessInput.disabled = true;
    } else if (attempts >= 6) {
        alert(`Sorry, you failed. The word was ${targetWord}.`);
        guessInput.disabled = true;
    }
}