let score = 0;
const goose = document.getElementById("goose");
const scoreDisplay = document.getElementById("score");
const honkSound = document.getElementById("honk");
 
goose.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    honkSound.currentTime = 0;
    honkSound.play();
});