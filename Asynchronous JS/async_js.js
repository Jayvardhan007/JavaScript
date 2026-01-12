/* 
What Asynchronous JavaScript does is that it allows you to break down bigger problems into smaller tasks 
Three methods: Callbacks, Promises, and Async/Await
Asynchronous JavaScript allows the program to continue running while waiting for an operation to complete, 
which helps in improving performance and responsiveness, especially in web applications where tasks like network requests can take time.

In simple terms, asynchronous means 10 tasks 10 done at the same time instead of waiting for each task to finish before starting the next one.
and synchronous means 1 task at a time, waiting for each task to finish before starting the next one.

Callbacks: A callback is a function passed into another function as an argument, which is then invoked inside the outer function to complete some kind of routine or action.

In simple terms, a function inside a function is called a callback function and it forms connections between different functions.
*/


/*
let stocks = {
    Fruits: ["strawberry", "banana", "mango", "grapes"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "peanuts"]
};

let order = (fruit_name, call_production) => {
    setTimeout(() => {
        console.log(`${stocks.Fruits[fruit_name]} was selected`);
        call_production();
    }, 2000);
};

let production = () => {
    setTimeout(() => {
        console.log("Production has started");

        // this is called callback hell

        setTimeout(() => {
            console.log("The fruit has been chopped");

            setTimeout(() => {
                console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} was added`);

                setTimeout(() => {
                    console.log("The machine has been started");

                    setTimeout(() => {
                        console.log(`Icecream was placed on ${stocks.holder[0]}`);

                        setTimeout(() => {
                            console.log(`${stocks.toppings[0]} was added as toppings`);

                            setTimeout(() => {
                                console.log("serve icecream");
                                
                            }, 2000);

                        }, 3000);

                    }, 2000);

                }, 1000);

            }, 1000);

        }, 2000);

    }, 0);
};

order(2, production);

*/

// What's the solution to callback hell?
// Promises and Async/Await

// A promise is an object that may produce a single value some time in the future: either a resolved value or a reason that it's not resolved (e.g., a network error occurred). A promise may be in one of 3 possible states: fulfilled, rejected, or pending.

/*
let stocks = {
    Fruits: ["strawberry", "banana", "mango", "grapes"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "peanuts"]
}

let is_shop_open = true;
// let is_shop_open = false;

let order = (time, work) => {

    return new Promise( (resolve, reject) => {

        if (is_shop_open) {
            setTimeout(() => {
                resolve( work() );
            }, time);
        }

        else {
            reject(console.log("Our shop is closed"));
        }

    })

};

order(2000, () => console.log(`${stocks.Fruits[0]} was selected`))

.then (() => {
    return order(0, () => console.log("Production has started"));
})

.then (() => {
    return order(2000, () => console.log("The fruit has been chopped"));
})

.then (() => {
    return order(1000, () => console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} was added`));
})

.then (() => {
    return order(1000, () => console.log("The machine has been started"));
})

.then (() => {
    return order(2000, () => console.log(`Icecream was placed on ${stocks.holder[0]}`));
})

.then (() => {
    return order(3000, () => console.log(`${stocks.toppings[0]} was added as toppings`));
})

.then (() => {
    return order(2000, () => console.log("serve icecream"));
})

.catch(() => {
    console.log("Customer left");   // catches any error that occurs in the promise chain
})

.finally(() => {
    console.log("Day ended, shop is closed");  // will run regardless of the promise being resolved or rejected
});

*/

// Async/Await is a modern way to handle asynchronous operations in JavaScript. It is built on top of Promises and provides a more readable and straightforward syntax for working with asynchronous code.
// Difference between Promises and Async/Await is that Async/Await makes asynchronous code look and behave more like synchronous code, which can be easier to read and understand. Promises, on the other hand, use .then() and .catch() methods to handle asynchronous operations, which can lead to more nested and complex code structures.

let stocks = {
    Fruits: ["strawberry", "banana", "mango", "grapes"],
    liquid: ["water", "ice"],
    holder: ["cone", "cup", "stick"],
    toppings: ["chocolate", "peanuts"]
}

let is_shop_open = true;
// let is_shop_open = false;

function time (ms) {
    return new Promise((resolve, reject) => {
        if (is_shop_open) {
            setTimeout(resolve, ms);
        }
        else {
            reject(console.log("Shop is closed"));
        }
    });
}

async function kitchen() {
    try {
        await time(2000);
        console.log(`${stocks.Fruits[0]} was selected`);

        await time(0);
        console.log("Production has started");

        await time(2000);
        console.log(`The ${stocks.Fruits[0]} has been chopped`);

        await time(1000);
        console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} was added`);

        await time(1000);
        console.log("The machine has been started");

        await time(2000);
        console.log(`Icecream was placed on ${stocks.holder[0]}`);

        await time(3000);
        console.log(`${stocks.toppings[0]} was added as toppings`);

        await time(2000);
        console.log("Serve icecream");
    }
    catch (error) {
        console.log("Customer left", error);
    }
    finally {
        await time(2000);
        console.log("Day ended, shop is closed");
    }
}

kitchen();