// Display ko select karo
const display = document.getElementById("display");

// Number ya operator add karna
function appendValue(value) {
  display.value += value;
}

// Display clear karna
function clearDisplay() {
  display.value = "";
}

// Last character delete karna
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Result calculate karna
function calculateResult() {
  try {
    if (display.value === "") {
      return;
    }

    // % ko /100 me convert karna
    let expression = display.value.replace(/%/g, "/100");

    let result = eval(expression);

    display.value = result;
  } catch (error) {
    display.value = "Error";

    setTimeout(() => {
      display.value = "";
    }, 1000);
  }
}
