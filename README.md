# 🔐 SecureCheck – Password Strength Analyzer

SecureCheck is a browser-based password strength analyzer and secure password generator built using HTML, CSS, and JavaScript.

The project helps users understand how strong their passwords are, identify common password weaknesses, and generate stronger passwords using customizable options.

## 🚀 Features

### 1. Password Strength Analyzer
- Analyzes passwords in real time.
- Calculates a password security score out of 100.
- Classifies passwords as:
  - Very Weak
  - Weak
  - Moderate
  - Strong
  - Very Strong
- Checks password length and character combinations.
- Detects common passwords and predictable patterns.
- Provides an estimated password entropy value.

### 2. Password Requirements Checker
Checks whether the password contains:
- At least 8 characters.
- Uppercase letters.
- Lowercase letters.
- Numbers.
- Special characters.
- No detected common patterns.

### 3. Password Recommendations
- Identifies missing password requirements.
- Detects weak patterns.
- Provides suggestions to improve password strength.

### 4. Password Generator
Generates random passwords with customizable options:
- Uppercase letters (A–Z).
- Lowercase letters (a–z).
- Numbers (0–9).
- Special characters.
- Custom password length (8–32 characters).
- Option to exclude similar characters.
- Option to exclude specific characters.
- Copy generated passwords to the clipboard.

### 5. Security Dashboard
Displays:
- Overall security score.
- Number of requirements passed.
- Password strength classification.
- Number of detected issues.
- Visual circular score indicator.

### 6. Responsive Design
- Dark-themed user interface.
- Works on desktop, tablet, and mobile screens.
- Simple and user-friendly layout.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Password analysis and generation |
| Web Crypto API | Secure random password generation |

## 📁 Project Structure

```text
SecureCheck/
│
├── index.html
├── style.css
├── analyzer.js
├── suggestions.js
├── generator.js
├── main.js
└── README.md
```

### File Description

- **index.html** – Defines the structure of the application.
- **style.css** – Handles the dark theme, layout, and responsive styling.
- **analyzer.js** – Contains password analysis, strength scoring, pattern detection, and entropy calculation.
- **suggestions.js** – Generates password improvement recommendations.
- **generator.js** – Handles secure password generation and clipboard functionality.
- **main.js** – Connects the JavaScript functionality with the user interface.
- **README.md** – Provides project information and setup instructions.

## ⚙️ How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all six source files are present in the same folder.
4. Open `index.html` using Live Server.
5. Enter a password to analyze its strength.
6. Navigate to the Password Generator section to generate a new password.

No additional software installation or backend server is required.

## 🔒 Security and Privacy

- Password analysis is performed locally in the browser.
- Passwords are not intentionally transmitted to an external server.
- Password generation uses the browser's Web Crypto API.
- The project does not store passwords in a database.

**Note:** The password score and entropy are educational estimates. They do not guarantee resistance against every type of password attack. The project does not currently check passwords against known data breaches.

## 🎯 Project Objective

The main objective of SecureCheck is to demonstrate how password security concepts can be implemented in a simple web application.

It combines real-time password analysis, security recommendations, and customizable password generation to encourage better password practices.

## 🔮 Future Enhancements

- Integration with a known compromised-password checking service.
- More advanced password pattern detection.
- Password strength comparison.
- Downloadable security reports.
- Additional password generation options.
- Improved accessibility and user experience.

## 👩‍💻 Author

**Developed as a personal web development project.**

## 📄 License

This project is open-source and available for educational and personal learning purposes.
