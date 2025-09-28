const buttonEl = document.querySelectorAll("button");
const inputFieldEl = document.getElementById("result");

buttonEl.forEach((btn) => {
    btn.addEventListener("click", () => {
        const buttonValue = btn.textContent.trim();
        if (buttonValue === "C") {
            clearResult();
        } else if (buttonValue === "=") {
            calculateResult();
        } 
        else if(buttonValue ==="D"){
            backspace();
        }
        else {
            appendValue(buttonValue);
        }
    });
});

function calculateResult() {
    try {
        inputFieldEl.value = eval(inputFieldEl.value);
    } catch {
        inputFieldEl.value = "Error";
    }
}

function appendValue(buttonValue) {
    inputFieldEl.value += buttonValue;
    //inputFieldEl.value = inputField.value + buttonValue;
}

function clearResult() {
    inputFieldEl.value = "";
}
function backspace() {
    inputFieldEl.value = inputFieldEl.value.slice(0, -1);
}

