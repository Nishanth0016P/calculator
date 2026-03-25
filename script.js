const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let currentInput = "";

// Add click events
buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        // Clear
        if(value === "C"){
            currentInput = "";
            display.value = "";
        }

        // Equal
        else if(value === "="){
            try{
                currentInput = eval(currentInput);
                display.value = currentInput;
            }catch{
                display.value = "Error";
                currentInput = "";
            }
        }

        // Numbers & operators
        else{
            currentInput += value;
            display.value = currentInput;
        }

    });

});