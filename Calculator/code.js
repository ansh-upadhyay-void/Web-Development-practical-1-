function calculate(operator) {
    let first = document.getElementById("num1").value;
    let second = document.getElementById("num2").value;
    let result = document.getElementById("result");

    if (first === "" || second === "") {
        result.textContent = "Please enter both numbers";
        return;
    }

    let a = Number(first);
    let b = Number(second);
    let answer;

    if (operator === "+") {
        answer = a + b;
    } else if (operator === "-") {
        answer = a - b;
    } else if (operator === "*") {
        answer = a * b;
    } else {
        if (b === 0) {
            result.textContent = "Cannot divide by zero";
            return;
        }
        answer = a / b;
    }

    result.textContent = "Result: " + answer;
}