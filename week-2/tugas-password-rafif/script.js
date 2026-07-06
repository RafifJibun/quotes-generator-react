const lengthInput = document.getElementById("length");
const lowercase = document.getElementById("lowercase");
const uppercase = document.getElementById("uppercase");
const number = document.getElementById("number");
const symbol = document.getElementById("symbol");
const generateBtn = document.getElementById("generate-btn");
const passwordResult = document.getElementById("password");
const copyBtn = document.getElementById("copy-btn");

const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+-=[]{}<>?/~";

generateBtn.addEventListener("click", function () {
    const length = Number(lengthInput.value);
    if (length <= 0 || length > 80) {
        alert("Masukkan panjang passwword antara 1 hingga 80!");
        return;
    }
    let characters = "";
    let password = "";
    if (lowercase.checked) {
        characters += lowerChars;
    }
    if (uppercase.checked) {
    characters += upperChars;
    }
    if (number.checked) {
    characters += numberChars;
    }
    if (symbol.checked) {
    characters += symbolChars;
    }
    if (characters === "") {
        alert("Pilih minimal satu opsi!");
        return;
    }

function generatePassword(length, characters) {
    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }
    return password;
}

    passwordResult.value = generatePassword(length, characters);
    
});

copyBtn.addEventListener("click", function () {

    if(passwordResult.value === "") {
        alert("Generate password dulu!");
        return;
    }

    navigator.clipboard.writeText(passwordResult.value)
    alert("Password berhasil disalin!");
});