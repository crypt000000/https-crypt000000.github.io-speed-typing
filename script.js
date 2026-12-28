const typingText = document.querySelector(".typing-text p"),
    inpField = document.querySelector(".input-field"),
    tryAgainBtn = document.querySelector("#try-again"),
    accuracyTag = document.querySelector(".accuracy span"),
    summary = document.querySelector(".summary"),
    bestTag = document.querySelector(".best b"),
    timeButtons = document.querySelectorAll("[data-time]"),
    modeButtons = document.querySelectorAll("[data-mode]"),
    timeTag = document.querySelector(".time span b"),
    mistakeTag = document.querySelector(".mistake span"),
    wpmTag = document.querySelector(".wpm span"),
    cpmTag = document.querySelector(".cpm span");

let timer,
    maxTime = 60,
    lastIndex = -1,
    hardMode = false,
    typedSoFar = "",
    timeLeft = maxTime,
    charIndex = 0,
    mistakes = 0,
    isTyping = false,
    isFinished = false;

function addText(text) {
    text.split("").forEach(char => {
        const span = document.createElement("span");
        span.textContent = char;
        typingText.appendChild(span);
    });
}

// Picks a passage that is different from the one before it
function randomParagraph() {
    let index;
    do {
        index = Math.floor(Math.random() * paragraphs.length);
    } while (index === lastIndex);
    lastIndex = index;
    return paragraphs[index];
}

function loadParagraph() {
    typingText.innerHTML = "";
    addText(randomParagraph());
    typingText.parentElement.scrollTop = 0;

    typingText.querySelectorAll("span")[0].classList.add("active");
}

function initTyping() {
    if (isFinished) return;

    // Hard mode: undo any change that removes or replaces typed letters
    if (hardMode && !inpField.value.startsWith(typedSoFar)) {
        inpField.value = typedSoFar;
        return;
    }
    typedSoFar = inpField.value;

    // Add another passage before the typist reaches the end
    while (inpField.value.length > typingText.children.length - 20) {
        addText(" " + randomParagraph());
    }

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
        typingText.parentElement.scrollTop = Math.max(characters[charIndex].offsetTop - 60, 0);
    }

    updateStats();
}

function updateStats() {
    const elapsedTime = maxTime - timeLeft;
    const correct = Math.max(charIndex - mistakes, 0);
    const wpm = elapsedTime > 0 ? Math.round((correct / 5) / elapsedTime * 60) : 0;

    mistakeTag.innerText = mistakes;
    accuracyTag.innerText = getAccuracy() + "%";
    wpmTag.innerText = wpm;
    cpmTag.innerText = correct;
}

function endGame() {
    clearInterval(timer);
    isFinished = true;
    inpField.blur();
    showSummary();
}

function getAccuracy() {
    return charIndex ? Math.floor((charIndex - mistakes) / charIndex * 100) : 100;
}

// Best WPM is saved separately for each time and mode
function bestKey() {
    return "bestWpm" + maxTime + (hardMode ? "hard" : "");
}

function getBest() {
    try {
        return Number(localStorage.getItem(bestKey())) || 0;
    } catch {
        return 0;
    }
}

function showSummary() {
    const wpm = Number(wpmTag.innerText);
    const isNewBest = wpm > getBest();

    if (isNewBest) {
        try {
            localStorage.setItem(bestKey(), wpm);
        } catch {
            // Storage is blocked, so the score just isn't saved
        }
        bestTag.innerText = wpm;
    }

    summary.textContent = `Time's up! ${wpm} WPM, ${getAccuracy()}% accuracy.` +
        (isNewBest ? " New best!" : "");
    summary.hidden = false;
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
    inpField.value = typedSoFar = "";
    timeTag.innerText = timeLeft;
    mistakeTag.innerText = 0;
    accuracyTag.innerText = "100%";
    summary.hidden = true;
    bestTag.innerText = getBest();
    wpmTag.innerText = 0;
    cpmTag.innerText = 0;
    loadParagraph();
}

modeButtons.forEach(button => {
    button.addEventListener("click", () => {
        hardMode = button.dataset.mode === "hard";
        modeButtons.forEach(other => other.classList.toggle("selected", other === button));
        resetGame();
    });
});

resetGame();
document.addEventListener("keydown", () => inpField.focus());
typingText.addEventListener("click", () => inpField.focus());
inpField.addEventListener("paste", (event) => event.preventDefault());
inpField.addEventListener("input", initTyping);
tryAgainBtn.addEventListener("click", resetGame);

timeButtons.forEach(button => {
    button.addEventListener("click", () => {
        maxTime = Number(button.dataset.time);
        timeButtons.forEach(other => other.classList.toggle("selected", other === button));
        resetGame();
    });
});

