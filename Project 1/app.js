// Variables

let btn = document.querySelector('#new-quote');
let quote = document.querySelector('.quote');
let person = document.querySelector('.person'); 

const quotes = [
    {
        quote: `“The best way to get started is to quit talking and begin doing.”`,
        person: `Walt Disney`
    },
    {
        quote: `“The pessimist sees difficulty in every opportunity. The optimist sees opportunity in every difficulty.”`,
        person: `Winston Churchill`
    },
    {
        quote: `“Don’t let yesterday take up too much of today.”`,
        person: `Will Rogers`
    },
    {
        quote: `“Our lives begin to end the day we become silent about things that matter.”`,
        person: `Martin Luther King Jr.`
    },
    {
        quote: `“The only way to do great work is to love what you do.”`,
        person: `Steve Jobs`
    },
    {
        quote: `“If you look at what you have in life, you’ll always have more. If you look at what you don’t have in life, you’ll never have enough.”`,
        person: `Oprah Winfrey`
    },
    {
        quote: `“Success is not in what you have, but who you are.”`,
        person: `Bo Bennett`
    }];

btn.addEventListener('click', function() {

    let random = Math.floor(Math.random() * quotes.length);

    quote.innerText = quotes[random].quote;
    person.innerText = quotes[random].person;

})