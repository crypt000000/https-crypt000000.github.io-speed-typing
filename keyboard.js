// On-screen keyboard that lights up each key you type
const keyboard = document.querySelector(".keyboard");
const keyRows = [
    ["`", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "Backspace"],
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]", "\\"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'"],
    ["Shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
    [" "]
];
const keyLabels = { Backspace: "⌫", Shift: "⇧", " ": "Space" };
// Symbols typed with Shift light up the key they share
const shifted = { "!": "1", "@": "2", "#": "3", "$": "4", "%": "5", "^": "6", "&": "7",
    "*": "8", "(": "9", ")": "0", "_": "-", ":": ";", '"': "'", "<": ",", ">": ".", "?": "/",
    "~": "`", "+": "=", "{": "[", "}": "]", "|": "\\" };
const keys = {};

keyRows.forEach(row => {
    const rowDiv = document.createElement("div");
    rowDiv.className = "keyboard-row";

    row.forEach(name => {
        const key = document.createElement("span");
        key.className = name === " " ? "key space" : "key";
        key.dataset.key = name;
        key.textContent = keyLabels[name] || name.toUpperCase();
        keys[name] = key;
        rowDiv.appendChild(key);
    });

    keyboard.appendChild(rowDiv);
});

function lightKey(name, result) {
    const key = keys[name];
    if (!key) return;

    key.classList.remove("right", "wrong");
    key.classList.add("pressed");
    if (result) key.classList.add(result);
    clearTimeout(key.offTimer);
    key.offTimer = setTimeout(() => key.classList.remove("pressed", "right", "wrong"), 300);
}

// The input event works with phone keyboards and laptop keyboards
document.querySelector(".input-field").addEventListener("input", (event) => {
    if (event.inputType && event.inputType.startsWith("delete")) {
        lightKey("Backspace");
        return;
    }

    const char = (event.data || "").slice(-1);
    if (!char) return;

    // script.js has already marked the character in the passage, so match its color
    const typed = document.querySelectorAll(".typing-text p span")[event.target.selectionStart - 1];
    const result = typed && typed.classList.contains("incorrect") ? "wrong" : "right";

    lightKey(shifted[char] || char.toLowerCase(), result);
    if (shifted[char] || char !== char.toLowerCase()) lightKey("Shift", result);
});
