
/* =========================
   LOGIN AND LOGOUT
========================= */

const correctUsername = "peterjohn";
const correctPassword = "012345";

function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("loginMessage");

    if (username === correctUsername &&
        password === correctPassword) {

        sessionStorage.setItem("loggedIn", "true");
        openCalculator();

    } else {
        message.textContent = "Incorrect username or password!";
    }
}

function openCalculator() {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("calculatorPage").classList.remove("hidden");

    document.getElementById("welcomeMessage").textContent =
        "Welcome, peterjohn!";

    document.getElementById("password").value = "";
    document.getElementById("loginMessage").textContent = "";
}

function logout() {
    sessionStorage.removeItem("loggedIn");

    document.getElementById("calculatorPage").classList.add("hidden");
    document.getElementById("loginPage").classList.remove("hidden");

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("loginMessage").textContent = "";

    clearAll();
}

function checkLogin() {
    if (sessionStorage.getItem("loggedIn") === "true") {
        openCalculator();
    } else {
        document.getElementById("loginPage").classList.remove("hidden");
        document.getElementById("calculatorPage").classList.add("hidden");
    }
}


/* =========================
   SCIENTIFIC CALCULATOR
========================= */

let expression = "";
let isDegree = true;

const expressionDisplay = document.getElementById("expression");
const resultDisplay = document.getElementById("result");

function append(value) {
    expression += value;
    expressionDisplay.textContent = expression;
}

function clearAll() {
    expression = "";
    expressionDisplay.textContent = "0";
    resultDisplay.textContent = "0";
}

function deleteLast() {
    expression = expression.slice(0, -1);
    expressionDisplay.textContent = expression || "0";
}

function toggleMode() {
    isDegree = !isDegree;

    document.getElementById("modeBtn").textContent =
        isDegree ? "DEG" : "RAD";
}

function factorial(n) {
    if (!Number.isInteger(n) || n < 0 || n > 170) {
        throw new Error("Invalid factorial");
    }

    let answer = 1;

    for (let i = 2; i <= n; i++) {
        answer *= i;
    }

    return answer;
}

function scientific(fn) {
    const functions = {
        sin: "sin(",
        cos: "cos(",
        tan: "tan(",
        log: "log(",
        ln: "ln(",
        sqrt: "sqrt(",
        fact: "fact(",
        abs: "abs(",
        inv: "inv("
    };

    if (!functions[fn]) return;

    expression += functions[fn];
    expressionDisplay.textContent = expression;
}

function calculate() {
    try {
        if (!expression.trim()) return;

        let exp = expression
            .replace(/pi/gi, "PI")
            .replace(/\be\b/g, "E");

        // Check allowed calculator characters
        if (!/^[0-9+\-*/().,%\sA-Za-z_^]+$/.test(exp)) {
            throw new Error("Invalid expression");
        }

        // Trigonometry
        exp = exp.replace(
            /sin\(/g,
            isDegree ? "sinDeg(" : "Math.sin("
        );

        exp = exp.replace(
            /cos\(/g,
            isDegree ? "cosDeg(" : "Math.cos("
        );

        exp = exp.replace(
            /tan\(/g,
            isDegree ? "tanDeg(" : "Math.tan("
        );

        // Other scientific functions
        exp = exp.replace(/log\(/g, "Math.log10(");
        exp = exp.replace(/ln\(/g, "Math.log(");
        exp = exp.replace(/sqrt\(/g, "Math.sqrt(");
        exp = exp.replace(/abs\(/g, "Math.abs(");
        exp = exp.replace(/fact\(/g, "factorial(");
        exp = exp.replace(/inv\(/g, "(1/(");

        // Constants
        exp = exp.replace(/\bPI\b/g, "Math.PI");
        exp = exp.replace(/\bE\b/g, "Math.E");

        // Powers
        exp = exp.replace(/\^/g, "**");

        // Percentages
        exp = exp.replace(
            /(\d+(?:\.\d+)?)%/g,
            "($1/100)"
        );

        // Calculate
        const result = Function(
            "factorial",
            "sinDeg",
            "cosDeg",
            "tanDeg",
            '"use strict"; return (' + exp + ')'
        )(
            factorial,
            x => Math.sin(x * Math.PI / 180),
            x => Math.cos(x * Math.PI / 180),
            x => Math.tan(x * Math.PI / 180)
        );

        if (!Number.isFinite(result)) {
            throw new Error("Math Error");
        }

        resultDisplay.textContent =
            Number(result.toPrecision(12)).toString();

    } catch (error) {
        resultDisplay.textContent = "Error";
    }
}


/* =========================
   START WEBSITE
========================= */

window.addEventListener("load", checkLogin);
