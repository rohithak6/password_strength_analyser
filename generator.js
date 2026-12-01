// PASSWORD GENERATOR

const generatedPassword =
    document.getElementById("generatedPassword");

const copyPassword =
    document.getElementById("copyPassword");

const generateButton =
    document.getElementById("generateButton");

const passwordLength =
    document.getElementById("passwordLength");

const lengthValue =
    document.getElementById("lengthValue");

const includeUppercase =
    document.getElementById("includeUppercase");

const includeLowercase =
    document.getElementById("includeLowercase");

const includeNumbers =
    document.getElementById("includeNumbers");

const includeSymbols =
    document.getElementById("includeSymbols");

const excludeSimilar =
    document.getElementById("excludeSimilar");

const excludeCharacters =
    document.getElementById("excludeCharacters");

const copyMessage =
    document.getElementById("copyMessage");

const generatedStrengthText =
    document.getElementById("generatedStrengthText");

const generatedStrengthProgress =
    document.getElementById("generatedStrengthProgress");


// Secure random number generation

function secureRandomInt(max) {

    if (!Number.isSafeInteger(max) || max < 1) {
        throw new Error("Invalid random number range.");
    }

    const randomValues = new Uint32Array(1);

    const range = 4294967296;
    const limit = Math.floor(range / max) * max;

    let value;

    do {
        crypto.getRandomValues(randomValues);
        value = randomValues[0];

    } while (value >= limit);

    return value % max;
}


// Shuffle password characters

function shufflePassword(passwordArray) {

    for (let i = passwordArray.length - 1; i > 0; i--) {

        const j = secureRandomInt(i + 1);

        [passwordArray[i], passwordArray[j]] =
            [passwordArray[j], passwordArray[i]];
    }

    return passwordArray;
}


// Generate password

function generatePassword() {

    const length = Number(passwordLength.value);

    const similarCharacters = "O0Il1";

    const customExcluded = excludeCharacters.value;

    let uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let lowercase = "abcdefghijklmnopqrstuvwxyz";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    // Remove similar characters

    if (excludeSimilar.checked) {

        uppercase = uppercase
            .split("")
            .filter(char => !similarCharacters.includes(char))
            .join("");

        lowercase = lowercase
            .split("")
            .filter(char => !similarCharacters.includes(char))
            .join("");

        numbers = numbers
            .split("")
            .filter(char => !similarCharacters.includes(char))
            .join("");
    }

    // Apply custom exclusions

    const filterExcluded = characters => {

        return characters
            .split("")
            .filter(char => !customExcluded.includes(char))
            .join("");
    };

    uppercase = filterExcluded(uppercase);
    lowercase = filterExcluded(lowercase);
    numbers = filterExcluded(numbers);
    symbols = filterExcluded(symbols);

    // Selected character groups

    const selectedSets = [];

    if (includeUppercase.checked) {
        selectedSets.push(uppercase);
    }

    if (includeLowercase.checked) {
        selectedSets.push(lowercase);
    }

    if (includeNumbers.checked) {
        selectedSets.push(numbers);
    }

    if (includeSymbols.checked) {
        selectedSets.push(symbols);
    }

    // Validate selections

    if (selectedSets.length === 0) {

        alert("Please select at least one character type.");
        return;
    }

    if (length < selectedSets.length) {

        alert("Password length is too short for the selected character types.");
        return;
    }

    if (selectedSets.some(set => set.length === 0)) {

        alert(
            "One selected character category has no available characters. Change your exclusions."
        );

        return;
    }

    // Combine selected characters

    const allCharacters = selectedSets.join("");

    const passwordArray = [];

    // Ensure at least one character from each selected category

    selectedSets.forEach(set => {

        passwordArray.push(
            set[secureRandomInt(set.length)]
        );

    });

    // Fill remaining password length

    while (passwordArray.length < length) {

        passwordArray.push(
            allCharacters[secureRandomInt(allCharacters.length)]
        );
    }

    // Shuffle

    shufflePassword(passwordArray);

    const password = passwordArray.join("");

    // Display password

    generatedPassword.value = password;

    copyMessage.textContent = "";

    updateGeneratedStrength(password);
}


// Update generated password strength

function updateGeneratedStrength(password) {

    const result = analyzePassword(password);

    generatedStrengthText.textContent = result.strength;

    generatedStrengthProgress.style.width =
        result.score + "%";

    if (result.score < 40) {
        generatedStrengthProgress.style.background = "#ef4444";
    } else if (result.score < 60) {
        generatedStrengthProgress.style.background = "#f59e0b";
    } else if (result.score < 80) {
        generatedStrengthProgress.style.background = "#38bdf8";
    } else {
        generatedStrengthProgress.style.background = "#22c55e";
    }
}


// Reset generated strength

function resetGeneratedStrength() {

    generatedStrengthText.textContent = "Not Generated";

    generatedStrengthProgress.style.width = "0%";
}


// Slider

passwordLength.addEventListener("input", function () {

    lengthValue.textContent = passwordLength.value;

});


// Generate button

generateButton.addEventListener("click", generatePassword);


// Copy button

copyPassword.addEventListener("click", async function () {

    const password = generatedPassword.value;

    if (!password) {

        copyMessage.textContent = "Generate a password first.";
        return;
    }

    try {

        if (navigator.clipboard && window.isSecureContext) {

            await navigator.clipboard.writeText(password);

        } else {

            generatedPassword.focus();
            generatedPassword.select();

            const copied = document.execCommand("copy");

            if (!copied) {
                throw new Error("Copy failed");
            }
        }

        copyMessage.textContent = "Password copied successfully!";

    } catch (error) {

        copyMessage.textContent =
            "Unable to copy. Please copy the password manually.";

    }

});