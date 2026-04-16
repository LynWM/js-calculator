//Array for calculator history

let history = [];

//Arithmetic Operations

//ADDITION
function add(a, b) {
    let result = a + b;
    addToHistory(`${a} + ${b} = ${result}`);
    return result;
}

//SUBTRACTION
function subtract(a, b) {
    let result = a - b;
    addToHistory(`${a} - ${b} = ${result}`);
    return result;
}

//MULTIPLICATION
function multiply(a, b) {
    let result = a * b;
    addToHistory(`${a} * ${b} = ${result}`);
    return result;
}

//DIVISION
function divide(a, b) {

    //when b is 0 (division can't take place)
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    let result = a / b;
    addToHistory(`${a} / ${b} = ${result}`);
    return result;
}

// History
function addToHistory(operation) {
    history.push(operation);
}

//Viewing History
function showHistory() {
    console.log("Calculator History:");
    history.forEach(item => console.log(item));    
}

//Clear History
function clearHistory() {
    history = [];
}

//testing operations
add(5, 3);        
subtract(10, 4);  
multiply(2, 6);   
divide(8, 2);  

showHistory();