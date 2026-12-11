const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()-_=+";

const allCharacters = uppercase + lowercase + numbers + symbols;

function getRandomChar(string) {
    const randomIndex = Math.floor(Math.random() * string.length);
    return string[randomIndex];
}

function generateKey(length) {
    if (length < 12) length = 12;
    if (length > 50) length = 50;

    const keyChars = [];

    keyChars.push(getRandomChar(uppercase));
    keyChars.push(getRandomChar(lowercase));
    keyChars.push(getRandomChar(numbers));
    keyChars.push(getRandomChar(symbols));

    const remainingLength = length - keyChars.length;
    for (let i = 0; i < remainingLength; i++) {
        keyChars.push(getRandomChar(allCharacters));
    }

    keyChars.sort(() => Math.random() - 0.5);
    return keyChars.join("");
}

export function initKeyGenerator() {
    const formEl = document.getElementById("key-form");
    const lengthInput = document.getElementById("key-length");
    const resultInput = document.getElementById("key-result");
    const displayGroup = document.getElementById("key-display-group");
    
    if (!formEl || !resultInput) return;

    if (displayGroup) {
        displayGroup.classList.remove("show");
    }

    formEl.addEventListener("submit", (e) => {
        e.preventDefault();

        const length = parseInt(lengthInput.value, 10) || 12;
        const newKey = generateKey(length);

        resultInput.value = newKey;

        if (displayGroup) {
            displayGroup.classList.add("show");
        }
    });
}