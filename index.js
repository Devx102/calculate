const button = document.querySelectorAll("button");
const inputBox = document.querySelector("input");
const equalTo = document.getElementById("equalTo");
const clear = document.getElementById("clearAll");
const cancel = document.getElementById("cancel");
const operators = ["-", "+", "*", "/", "÷"];

button.forEach((button) => {
  button.addEventListener("click", () => {
    let value = button.textContent;
    const lastNo = inputBox.value.slice(-1);

    if (value === "÷") value = "/";
    if (value === "x") value = "*";
    

    if (operators.includes(value) && operators.includes(lastNo)) return;

    if (button === equalTo || button === clear || button === cancel) return;
    inputBox.value += value;
    console.log("chicken");
  });
});

clear.addEventListener("click", () => {
  inputBox.value = "";
});

cancel.addEventListener("click", () => {
  inputBox.value = inputBox.value.slice(0, -1);
});
equalTo.addEventListener("click", () => {
  inputBox.value = eval(inputBox.value);
});
