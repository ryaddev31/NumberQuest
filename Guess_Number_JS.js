let Secretnumber = Math.floor(Math.random() * 10000) + 1;
let attempts = 20;
let gameOver = false;

document.getElementById("Play-Btn").addEventListener("click", function() {
    if (gameOver) return;

    let userGuess = parseInt(document.getElementById("Input").value);

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 10000) {
        document.getElementById("Message").textContent = "OUT OF RANGE 🚫 Stay between 1–10000!";
        return;
    }

    if (userGuess === Secretnumber) {
        document.getElementById("Message").textContent = "YOU WON! Absolute legend! 🎉";
        document.getElementById("Attempts").textContent = "Found it in " + (20 - attempts + 1) + " tries!";
        document.getElementById("Play-Btn").style.display = "none";
        document.getElementById("Replay-Btn").style.display = "block";
        gameOver = true;
        return;
    }

    attempts--;

    if (attempts === 0) {
        document.getElementById("Message").textContent = "GAME OVER 💀 The number was " + Secretnumber + "!";
        document.getElementById("Attempts").textContent = "No more tries left!";
        document.getElementById("Play-Btn").style.display = "none";
        document.getElementById("Replay-Btn").style.display = "block";
        gameOver = true;
        return;
    }

    if (userGuess < Secretnumber) {
        document.getElementById("Message").textContent = "TOO SMALL! Aim higher! ⬆️";
    } else {
        document.getElementById("Message").textContent = "TOO BIG! Go lower! ⬇️";
    }

    document.getElementById("Attempts").textContent = attempts + " tries left, make it count!";
    document.getElementById("Input").value = "";
});

document.getElementById("Replay-Btn").addEventListener("click", function() {
    Secretnumber = Math.floor(Math.random() * 10000) + 1;
    attempts = 20;
    gameOver = false;

    document.getElementById("Input").value = "";
    document.getElementById("Message").textContent = "";
    document.getElementById("Attempts").textContent = "20 tries left, make it count!";
    document.getElementById("Play-Btn").style.display = "block";
    document.getElementById("Replay-Btn").style.display = "none";
});

document.getElementById("Input").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        document.getElementById("Play-Btn").click();
    }
});
