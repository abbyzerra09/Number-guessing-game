const guessField = document.getElementById("guessField");
const containerDiv = document.getElementById("container");
const submit = document.getElementById("submit");
const guesses = document.getElementById("guesses");
const result = document.getElementById("result");
const highOrLow = document.getElementById("highOrLow");

let randomNum = Math.floor(Math.random() * 100) + 1;

let previousGuesses = []
let attempts = 0;
function numberGuessed() {
    const userGuess = Number(guessField.value); //number here helps to keep user guessed number into number and not into string.
    
    if(!userGuess) {
        alert("Enter a valid number");
        return;     //ignore empty value
    }
    else if(userGuess > 100) {
        alert("enter a valid number");
        guessField.value = " ";
        return;
    }
    else if(userGuess < 1) {
        alert("enter a valid number");
        guessField.value = " ";
        return;
    }
    

    attempts++;
    previousGuesses.push(userGuess);

    guesses.textContent = "Previous Guesses:  " + previousGuesses.join(",");  //.join helps to join two numbers with what we have given. In this case we have gave (,)

    if(userGuess === randomNum) {
        result.textContent = "CONGRATULATIONS! You guessed Right Number";
        result.style.backgroundColor = "lightGreen";
        highOrLow.textContent = `You Guessed Correct in ${attempts} attempts`;
        gameOver()
    } 
    else if (attempts === 7){
        result.textContent = "GAME OVER !!!";
        result.style.backgroundColor = "red";
        highOrLow.textContent = `Correct number was "${randomNum}"`;;
        gameOver()
    }
    else{
        result.textContent = "Wrong!";
        result.style.backgroundColor = "red";
        if(userGuess < randomNum) {
            highOrLow.textContent = "TOO LOW! TRY AGAIN";
        } 
        else{
            highOrLow.textContent = "TOO HIGH! TRY AGAIN";
        } 
    }
    guessField.value = "";
}

function gameOver() {
    guessField.disabled = true;  // disable the input field after 10 attempts
    submit.disabled = true;  // same as above!

    const newButton = document.createElement("button")
    newButton.id = "resetButton";
    newButton.textContent = "Play again";

    // CSS properties
    newButton.style.display = "flex";
    newButton.style.margin = "10px auto";
    newButton.style.padding = "5px 20px";
    newButton.style.fontSize = "14px";
    newButton.style.cursor = "pointer";
    // ended
    containerDiv.appendChild(newButton);
    
    newButton.addEventListener("click", resetGame);
}

function resetGame() {

    previousGuesses = [];
    attempts = 0;
    randomNum = Math.floor(Math.random() *100) +1;  // New Number Created after game Reset

    guesses.textContent = "";
    result.textContent = "";
    result.style.backgroundColor = "";
    highOrLow.textContent = "";

    guessField.disabled = false;
    submit.disabled = false;
    guessField.value = "";

    const resetButton = document.getElementById("resetButton")
    if(resetButton)
        resetButton.remove();
}

submit.addEventListener("click", numberGuessed);

guessField.addEventListener("keydown", function(e) {
    if(e.key === "Enter") {
        numberGuessed();
    }
})