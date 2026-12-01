// PASSWORD FEEDBACK

function generateFeedback(checks, password, weakPatterns) {

    const feedback = [];

    if (!checks.length) {
        feedback.push("Use at least 8 characters.");
    }

    if (password.length < 12) {
        feedback.push("Try using at least 12 characters.");
    }

    if (!checks.uppercase) {
        feedback.push("Add an uppercase letter.");
    }

    if (!checks.lowercase) {
        feedback.push("Add a lowercase letter.");
    }

    if (!checks.number) {
        feedback.push("Include at least one number.");
    }

    if (!checks.special) {
        feedback.push("Include a special character.");
    }

    weakPatterns.forEach(pattern => {
        feedback.push(pattern + ". Avoid predictable patterns.");
    });

    if (feedback.length === 0) {
        feedback.push("Excellent! Your password meets all the checks.");
    }

    return feedback;
}