// DOM Manipulation

// Event Listeners

// element.addEventListener(event, function, useCapture);  - useCapture is optional and is a boolean data type

// element.addEventListener("click", function); 

const button2 = document.querySelector(".btn-2");

function alertBtn() {
    alert("I also love JavaScript");
};

button2.addEventListener("click", alertBtn);

// Mouseover Event

const newBgColor = document.querySelector(".box-3");

function changeBgColor() {
    newBgColor.style.backgroundColor = "pink";
}

newBgColor.addEventListener("mouseover", changeBgColor);