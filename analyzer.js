// PASSWORD ANALYSIS

function analyzePassword(password) {

    if (password.length === 0) {
        return {
            score: 0,
            strength: "Not Entered",
            checks: {},
            feedback: [],
            entropy: 0,
            weakPatterns: []
        };
    }

    // Character checks
    const checks = {
        length: password.length >= 8,
        uppercase: /[A-Z]/.test(password),
        lowercase: /[a-z]/.test(password),
        number: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password),
        pattern: findWeakPatterns(password).length === 0
    };

    let score = 0;

    if (password.length >= 8) score += 15;
    if (password.length >= 12) score += 10;
    if (password.length >= 16) score += 10;

    if (checks.uppercase) score += 10;
    if (checks.lowercase) score += 10;
    if (checks.number) score += 10;
    if (checks.special) score += 15;
    if (checks.pattern) score += 20;

    const weakPatterns = findWeakPatterns(password);

    if (weakPatterns.length > 0) {
        score = Math.min(score, 40);
    }

    score = Math.min(score, 100);

    // Strength classification
    let strength;

    if (score < 20) {
        strength = "Very Weak";
    } else if (score < 40) {
        strength = "Weak";
    } else if (score < 60) {
        strength = "Moderate";
    } else if (score < 80) {
        strength = "Strong";
    } else {
        strength = "Very Strong";
    }

    const entropy = calculateEntropy(password);

    const feedback = generateFeedback(
        checks,
        password,
        weakPatterns
    );

    return {
        score,
        strength,
        checks,
        feedback,
        entropy,
        weakPatterns
    };
}


// FIND WEAK PATTERNS

function findWeakPatterns(password) {

    const patterns = [];

    const commonPasswords = [
        "password",
        "123456",
        "12345678",
        "qwerty",
        "admin",
        "letmein",
        "welcome",
        "iloveyou"
    ];

    const lowerPassword = password.toLowerCase();

    if (commonPasswords.includes(lowerPassword)) {
        patterns.push("Common password detected");
    }

    const dictionaryWords = [
        "love",
        "hello",
        "welcome",
        "admin",
        "secret",
        "computer",
        "master",
        "sunshine",
        "princess",
        "football",
        "monkey",
        "dragon"
    ];

    if (dictionaryWords.some(word => lowerPassword.includes(word))) {
        patterns.push("Common dictionary word detected");
    }

    if (/(.)\1{3,}/i.test(password)) {
        patterns.push("Repeated characters detected");
    }

    if (/^(.{2,})\1+$/.test(password)) {
        patterns.push("Repeated sequence detected");
    }

    if (/1234|2345|3456|4567|5678|6789|9876|8765/.test(password)) {
        patterns.push("Number sequence detected");
    }

    if (/abcd|bcde|cdef|defg|qwerty|asdf/i.test(password)) {
        patterns.push("Keyboard or letter sequence detected");
    }

    return patterns;
}


// ENTROPY CALCULATION

function calculateEntropy(password) {

    let poolSize = 0;

    if (/[a-z]/.test(password)) poolSize += 26;
    if (/[A-Z]/.test(password)) poolSize += 26;
    if (/[0-9]/.test(password)) poolSize += 10;
    if (/[^A-Za-z0-9]/.test(password)) poolSize += 32;

    if (poolSize === 0) {
        return 0;
    }

    const entropy = password.length * Math.log2(poolSize);

    return Number(entropy.toFixed(1));
}