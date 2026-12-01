// PASSWORD ANALYZER ELEMENTS

const passwordInput =
    document.getElementById("password");

const strengthText =
    document.getElementById("strengthText");

const strengthProgress =
    document.getElementById("strengthProgress");

const suggestionList =
    document.getElementById("suggestionList");

const togglePassword =
    document.getElementById("togglePassword");

const entropyValue =
    document.getElementById("entropyValue");


// Security Report Elements

const securityScore =
    document.getElementById("securityScore");

const checksPassed =
    document.getElementById("checksPassed");

const reportStrength =
    document.getElementById("reportStrength");

const issueCount =
    document.getElementById("issueCount");

const scoreCircle =
    document.getElementById("scoreCircle");

const circleScore =
    document.getElementById("circleScore");


// Update checklist

function updateCheck(elementId, passed, text) {

    const element = document.getElementById(elementId);

    element.textContent =
        (passed ? "✓ " : "✗ ") + text;

    element.classList.toggle("check-pass", passed);

    element.classList.toggle("check-fail", !passed);
}


// Reset checklist

function resetChecks() {

    const checks = [
        ["lengthCheck", "At least 8 characters"],
        ["uppercaseCheck", "Uppercase letter"],
        ["lowercaseCheck", "Lowercase letter"],
        ["numberCheck", "Number"],
        ["specialCheck", "Special character"],
        ["patternCheck", "No common patterns"]
    ];

    checks.forEach(([id, text]) => {

        updateCheck(id, false, text);

    });
}


// Reset security report

function resetSecurityReport() {

    securityScore.textContent = "0";
    circleScore.textContent = "0";

    checksPassed.textContent = "0/6";

    reportStrength.textContent = "-";

    issueCount.textContent = "0";

    scoreCircle.style.background =
        "conic-gradient(#38bdf8 0deg, #334155 0deg)";
}


// Update security report

function updateSecurityReport(result) {

    const passedChecks =
        Object.values(result.checks).filter(Boolean).length;

    const totalChecks = 6;

    const issues = totalChecks - passedChecks;

    securityScore.textContent = result.score;

    circleScore.textContent = result.score;

    checksPassed.textContent =
        passedChecks + "/" + totalChecks;

    reportStrength.textContent = result.strength;

    issueCount.textContent = issues;

    const angle = result.score * 3.6;

    let color = "#ef4444";

    if (result.score >= 40) {
        color = "#f59e0b";
    }

    if (result.score >= 60) {
        color = "#38bdf8";
    }

    if (result.score >= 80) {
        color = "#22c55e";
    }

    scoreCircle.style.background =
        `conic-gradient(${color} ${angle}deg, #334155 ${angle}deg)`;
}


// Update strength color

function updateStrength(result) {

    strengthText.textContent = result.strength;

    strengthProgress.style.width =
        result.score + "%";

    let color = "#ef4444";

    if (result.score >= 40) {
        color = "#f59e0b";
    }

    if (result.score >= 60) {
        color = "#38bdf8";
    }

    if (result.score >= 80) {
        color = "#22c55e";
    }

    strengthProgress.style.background = color;

    strengthText.style.color = color;
}


// Update recommendations

function updateSuggestions(feedback) {

    suggestionList.innerHTML = "";

    feedback.forEach(message => {

        const li = document.createElement("li");

        li.textContent = "• " + message;

        suggestionList.appendChild(li);

    });
}


// Analyze password when user types

passwordInput.addEventListener("input", function () {

    const password = passwordInput.value;

    if (password.length === 0) {

        strengthText.textContent = "Not Entered";

        strengthProgress.style.width = "0%";

        strengthText.style.color = "#38bdf8";

        entropyValue.textContent = "0 bits";

        suggestionList.innerHTML =
            "<li>Enter a password to get recommendations.</li>";

        resetChecks();

        resetSecurityReport();

        return;
    }

    // Analyze password

    const result = analyzePassword(password);

    // Update strength

    updateStrength(result);

    // Update entropy

    entropyValue.textContent =
        result.entropy + " bits";

    // Update checklist

    updateCheck(
        "lengthCheck",
        result.checks.length,
        "At least 8 characters"
    );

    updateCheck(
        "uppercaseCheck",
        result.checks.uppercase,
        "Uppercase letter"
    );

    updateCheck(
        "lowercaseCheck",
        result.checks.lowercase,
        "Lowercase letter"
    );

    updateCheck(
        "numberCheck",
        result.checks.number,
        "Number"
    );

    updateCheck(
        "specialCheck",
        result.checks.special,
        "Special character"
    );

    updateCheck(
        "patternCheck",
        result.checks.pattern,
        "No common patterns"
    );

    // Update recommendations

    updateSuggestions(result.feedback);

    // Update report

    updateSecurityReport(result);

});


// Show and hide password

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";

        togglePassword.textContent = "Hide";

    } else {

        passwordInput.type = "password";

        togglePassword.textContent = "Show";

    }

});