
function calculate() {

    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let num3 = Number(document.getElementById("num3").value);

    let output = document.getElementById("output");

    // Input validation (Accessibility + usability)
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        output.innerHTML = "⚠️ Please enter valid numbers.";
        return;
    }

    // Prevent division by zero
    if (num1 === 0 || num2 === 0 || num3 === 0) {
        output.innerHTML = "⚠️ Please fill in all fields.";
        return;
    }

    // Calculations
    let sum = num1 + num2 + num3;
    let average = sum / 3;
    let product = num1 * num2 * num3;
    let bigger = Math.max(num1, num2, num3);
    let smaller = Math.min(num1, num2, num3);
    let equal = "";

    if (num1 === num2 && num1 === num3) {
        equal = "All three numbers are equal";
    }
    else if (num1 === num2) {
        equal = "First and second numbers are equal";
    }
    else if (num1 === num3) {
        equal = "First and third numbers are equal";
    }
    else if (num2 === num3) {
        equal = "Second and third numbers are equal";
    }

    // Output results
    let result = "Sum: " + sum + "<br>" + 
    "Average: " + average.toFixed(2) + "<br>" +
    "Product: " + product + "<br>";

    //display biggest and smallest numbers
    if (bigger !== smaller) {
        result += bigger + " is the biggest." + "<br>" +
        smaller + " is the smallest." + "<br>";
    }

    // Display equal message if there are equal numbers
    if (equal) {
        result += equal;
    }

    //Final output
    output.innerHTML = result;
}