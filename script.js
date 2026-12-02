
let display = document.getElementById("display");
let expression = "";

function addNumber(number) {
    if (expression === "Error") {
        expression = "";
    }

    if (number === ".") {
        let currentNumber = expression.split(/[+\-*/%]/).pop();

        if (currentNumber.includes(".")) {
            return;
        }

        if (currentNumber === "") {
            expression += "0";
        }
    }

    expression += number;
    display.value = expression;
}

function addOperator(operator) {
    if (expression === "" || expression === "Error") {
        return;
    }

    if (/[+\-*/%]$/.test(expression)) {
        expression = expression.slice(0, -1);
    }

    expression += operator;
    display.value = expression;
}

function clearDisplay() {
    expression = "";
    display.value = "0";
}

function deleteNumber() {
    expression = expression.slice(0, -1);
    display.value = expression || "0";
}

function calculate() {
    if (expression === "") {
        return;
    }

    try {
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        expression = String(
            parseFloat(result.toPrecision(12))
        );

        display.value = expression;

    } catch (error) {
        display.value = "Error";
        expression = "Error";
    }
}
