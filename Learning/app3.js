// Event Probagation
// 3 Phases of Event Propagation
// 1. Event Capturing
// 2. Target 
// 3. Event Bubbling

window.addEventListener("click", function () {
    console.log("Window Clicked");
}, true);  // true for capturing phase

document.addEventListener("click", function () {
    console.log("Document Clicked");
}, true);  // true for capturing phase

// document.querySelector(".div2").addEventListener("click", function (e) {
//     e.stopPropagation();  // Stops further propagation
//     console.log("DIV 2");
// }, true);  // true for capturing phase

document.querySelector(".div2").addEventListener("click", function () {
    // e.stopPropagation();  // Stops further propagation
    console.log("DIV 2");
}, {once: true});  // true for capturing phase

document.querySelector(".div1").addEventListener("click", function () {
    console.log("DIV 1");
}, true);  // true for capturing phase

document.querySelector("button").addEventListener("click", function (e) {
    // e.preventDefault();  // Prevents default action
    console.log(e.target.innerText = 'Clicked!');
}, true);  // true for capturing phase, false for bubbling phase


// true for bubbling downwards (default is false)