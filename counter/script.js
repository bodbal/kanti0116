let counter = 0;

const counterDisplay = document.getElementById("counter");

document.getElementById("minus").addEventListener("click", () => {
  changeCounter(-1);
});

document.getElementById("plus").addEventListener("click", () => {
  changeCounter(1);
});

document.getElementById("minus10").addEventListener("click", () => {
  changeCounter(-10);
});

document.getElementById("plus10").addEventListener("click", () => {
  changeCounter(10);
});

function changeCounter(value) {
  counter += value;
  counterDisplay.textContent = counter;
}
