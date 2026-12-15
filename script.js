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
    isTyping = false;

function loadParagraph() {
    const randIndex = Math.floor(Math.random() * paragraphs.length);
    typingText.innerHTML = "";

    paragraphs[randIndex].split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        typingText.appendChild(span);
    });

    typingText.querySelectorAll("span")[0].classList.add("active");
    document.addEventListener("keydown", () => inpField.focus());
    typingText.addEventListener("click", () => inpField.focus());
}

function initTyping() {
    if (timeLeft <= 0) return;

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
            if (typedText[index] === span.innerText) {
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

    const elapsedTime = maxTime - timeLeft;
    let wpm = elapsedTime > 0
        ? Math.round(((charIndex - mistakes) / 5) / elapsedTime * 60)
        : 0;

    wpm = wpm < 0 || !wpm ? 0 : wpm;
    mistakeTag.innerText = mistakes;
    wpmTag.innerText = wpm;
    cpmTag.innerText = Math.max(charIndex - mistakes, 0);

    if (charIndex === characters.length) {
        clearInterval(timer);
        inpField.blur();
    }
}

function initTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timeTag.innerText = timeLeft;
    } else {
        clearInterval(timer);
        inpField.blur();
    }
}

function resetGame() {
    clearInterval(timer);
    timeLeft = maxTime;
    charIndex = mistakes = 0;
    isTyping = false;
    inpField.value = "";
    timeTag.innerText = timeLeft;
    mistakeTag.innerText = 0;
    wpmTag.innerText = 0;
    cpmTag.innerText = 0;
    loadParagraph();
}

loadParagraph();
inpField.addEventListener("input", initTyping);
tryAgainBtn.addEventListener("click", resetGame);

