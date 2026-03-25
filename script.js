const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Button clicks
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        handleInput(value);
    });
});


// Main logic
function handleInput(value){

    // Clear
    if(value === "C"){
        currentInput = "";
        updateDisplay();
        return;
    }

    // Backspace
    if(value === "⌫"){
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
        return;
    }

    // Equals
    if(value === "="){
        try{
            currentInput = eval(currentInput).toString();
        }catch{
            currentInput = "";
            display.value = "Error";
            return;
        }
        updateDisplay();
        return;
    }

    // Normal input
    currentInput += value;
    updateDisplay();
}


// Update display
function updateDisplay(){

    display.value = currentInput;

    // Dynamic font resizing
    if(currentInput.length > 12){
        display.style.fontSize = "18px";
    }
    else if(currentInput.length > 8){
        display.style.fontSize = "22px";
    }
    else{
        display.style.fontSize = "26px";
    }

    // Auto scroll
    display.scrollLeft = display.scrollWidth;
}


// Keyboard support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    // Numbers
    if(!isNaN(key)){
        handleInput(key);
    }

    // Operators
    else if(["+","-","*","/","."].includes(key)){
        handleInput(key);
    }

    // Enter
    else if(key === "Enter"){
        event.preventDefault();
        handleInput("=");
    }

    // Backspace
    else if(key === "Backspace"){
        handleInput("⌫");
    }

    // Escape
    else if(key === "Escape"){
        handleInput("C");
    }

});