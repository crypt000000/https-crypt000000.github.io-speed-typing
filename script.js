const typingText = document.querySelector(".typing-text p"),
    inpField = document.querySelector(".input-field"),
    tryAgainBtn = document.querySelector("button"),
    timeTag = document.querySelector(".time span b"),
    mistakeTag = document.querySelector(".mistake span"),
    wpmTag = document.querySelector(".wpm span"),
    cpmTag = document.querySelector(".cpm span");

let timer,
    maxTime = 60,
    timeLeft = maxTime,
    charIndex = 0,
    mistakes = 0,
    isTyping = false,
    isFinished = false;

function loadParagraph() {
    const randIndex = Math.floor(Math.random() * paragraphs.length);
    typingText.innerHTML = "";

    paragraphs[randIndex].split("").forEach(char => {
        const span = document.createElement("span");
        span.textContent = char;
        typingText.appendChild(span);
    });

    typingText.querySelectorAll("span")[0].classList.add("active");
}

function initTyping() {
    if (isFinished) return;

    const characters = typingText.querySelectorAll("span");
    const typedText = inpField.value;

    if (!isTyping) {
        timer = setInterval(initTimer, 1000);
        isTyping = true;
    }

    mistakes = 0;

    characters.forEach((span, index) => {
        span.classList.remove("correct", "incorrect", "active");

        if (index < typedText.length) {
            if (typedText[index] === span.textContent) {
                span.classList.add("correct");
            } else {
                span.classList.add("incorrect");
                mistakes++;
            }
        }
    });

    charIndex = Math.min(typedText.length, characters.length);
    if (characters[charIndex]) {
        characters[charIndex].classList.add("active");
    }

    updateStats();

    if (charIndex === characters.length) {
        endGame();
    }
}

function updateStats() {
    const elapsedTime = maxTime - timeLeft;
    const correct = Math.max(charIndex - mistakes, 0);
    const wpm = elapsedTime > 0 ? Math.round((correct / 5) / elapsedTime * 60) : 0;

    mistakeTag.innerText = mistakes;
    wpmTag.innerText = wpm;
    cpmTag.innerText = correct;
}

function endGame() {
    clearInterval(timer);
    isFinished = true;
    inpField.blur();
}

function initTimer() {
    timeLeft--;
    timeTag.innerText = timeLeft;
    updateStats();

    if (timeLeft <= 0) {
        endGame();
    }
}

function resetGame() {
    clearInterval(timer);
    timeLeft = maxTime;
    charIndex = mistakes = 0;
    isTyping = isFinished = false;
    inpField.value = "";
    timeTag.innerText = timeLeft;
    mistakeTag.innerText = 0;
    wpmTag.innerText = 0;
    cpmTag.innerText = 0;
    loadParagraph();
}

loadParagraph();
document.addEventListener("keydown", () => inpField.focus());
typingText.addEventListener("click", () => inpField.focus());
inpField.addEventListener("paste", (event) => event.preventDefault());
inpField.addEventListener("input", initTyping);
tryAgainBtn.addEventListener("click", resetGame);

