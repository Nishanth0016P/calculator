const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

let currentInput = "";
let history = [];

// Button clicks
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        handleInput(value);
    });
});


// Main logic
function handleInput(value){

    if(value === "C"){
        currentInput = "";
        updateDisplay();
        return;
    }

    if(value === "⌫"){
        currentInput = currentInput.slice(0, -1);
        updateDisplay();
        return;
    }

    if(value === "="){
        try{
            let result = eval(currentInput).toString();

            // Save to history
            addToHistory(currentInput + " = " + result);

            currentInput = result;
        }catch{
            currentInput = "";
            display.value = "Error";
            return;
        }
        updateDisplay();
        return;
    }

    currentInput += value;
    updateDisplay();
}


// Update display
function updateDisplay(){

    display.value = currentInput;

    if(currentInput.length > 12){
        display.style.fontSize = "18px";
    }
    else if(currentInput.length > 8){
        display.style.fontSize = "22px";
    }
    else{
        display.style.fontSize = "26px";
    }

    display.scrollLeft = display.scrollWidth;
}


// Add to history
function addToHistory(entry){

    history.push(entry);

    const li = document.createElement("li");

    li.textContent = entry;

    // Click to reuse
    li.addEventListener("click", () => {
        currentInput = entry.split("=")[0].trim();
        updateDisplay();
    });

    historyList.appendChild(li);

}


// Clear history
clearHistoryBtn.addEventListener("click", () => {

    history = [];
    historyList.innerHTML = "";

});


// Keyboard support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    if(!isNaN(key)){
        handleInput(key);
    }

    else if(["+","-","*","/","."].includes(key)){
        handleInput(key);
    }

    else if(key === "Enter"){
        event.preventDefault();
        handleInput("=");
    }

    else if(key === "Backspace"){
        handleInput("⌫");
    }

    else if(key === "Escape"){
        handleInput("C");
    }

});