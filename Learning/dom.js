// DOM - Document Object Model
// Use it to manipulate content, style and structure of web pages

// DOM Manipulation 

// GetElementById()

// const title = document.getElementById('main-heading');

// GetElementByClassName()

// const items = document.getElementsByClassName('list-item');

// GetElementByTagName()

// const listItems = document.getElementsByTagName('li');
// console.log(listItems);

// QuerySelector()
// It selects the first matching element
// const container = document.querySelector('div');

// QuerySelectorAll()
// const container1 = document.querySelectorAll('div');

// Styling Elements - Inline styling
// const title = document.querySelector('#main-heading');

// title.style.color = 'blue';

// const listItems = document.querySelectorAll('.list-item');

// for(i = 0; i < listItems.length; i++) {
//     listItems[i].style.fontSize = '5rem';
// }

// listItems.forEach(item => {
//     item.style.fontSize = '5rem';
// });

// console.log(title);

// Creating Elements

const ul = document.querySelector('li');
const li = document.createElement('li');

// Adding elements

// ul.append(li);

// Modifying the text

// const firstListItem = document.querySelector('.list-item');

// console.log(firstListItem.innerText);
// console.log(firstListItem.textContent);
// console.log(firstListItem.innerHTML);

li.innerText = 'X-men';

// Modifying Attributes and Classes

li.setAttribute('id', 'main-heading');
li.removeAttribute('id');

const title = document.querySelector('#main-heading');
console.log(title.getAttribute('id'));

li.classList.add('list-items');

li.classList.remove('list-items');

console.log(li.classList.contains('list-items'));

// Remove elements

li.remove();