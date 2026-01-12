// Event Delegation - It allows you to add a single event listener to a parent element that will fire for all descendants matching a selector, whether those descendants exist now or are added in the future.

// It allows users to append a SINGLE event listener to parent element that adds it to all of its present AND future descendants that match a selector.

document.querySelector('#football').addEventListener("click",
    function(e) {
        console.log("football is clicked!");

        const target = e.target;
        if(target.matches("li")) {
            target.style.backgroundColor = "lightgrey";
        }
    }
);

// instead of doing it for all the li elements individually, we just do it for the parent element (ul) and check if the clicked target matches the li selector.

// This is especially useful when you have a large number of elements or when elements are added dynamically.

document.querySelector('#sports').addEventListener("click", 
    function(e) {
        console.log(e.target.getAttribute('id') + " is clicked!");

        const target = e.target;

        if (target.matches("li")) {
            target.style.backgroundColor = "lightblue";
        }

    }
)

const sports = document.querySelector('#sports');
const newSport = document.createElement('li');

newSport.innerText = 'cricket';
newSport.setAttribute('id', 'cricket');

sports.appendChild(newSport);