/* Difference between var, let, and const in JavaScript

var: can be used to declare a variable that is function-scoped or globally-scoped. It can be re-declared and updated.

let: let will only be used within the scope where we declared it, can be used to declare a block-scoped variable. It can be updated but not re-declared within the same scope.

const: can be used to declare a block-scoped variable that cannot be updated or re-declared. The value must be assigned at the time of declaration.

*/

// Strings are immutable in JavaScript i.e. their individual characters cannot be changed, but the entire string can be reassigned.

var myGlobal = 10; // Global variable

function func1() {
    oopsGlobal = 5; // Implicitly creates a global variable
}

function func2() {
    var output = "";

    if (typeof myGlobal != "undefined") {
        output += "myGlobal:" + myGlobal; 
    }

    if (typeof oopsGlobal != "undefined") {
        output += " oopsGlobal:" + oopsGlobal;
    }

    console.log(output);
}

func1();
func2();

// When local and global variables have the same name, the local variable takes precedence within its scope.

var outerWear = "T-Shirt";

function myOutfit() {
    var outerWear = "sweater"; // Local variable
    return outerWear;
}

console.log(myOutfit()); // Outputs "sweater"
console.log(outerWear); // Outputs "T-Shirt"


/*
3 == '3' // true (loose equality, type coercion) as == checks for value only and tries to convert types if they are different to same
3 === '3' // false (strict equality) as === checks for both value and type without type conversion
3 !== '3' // true (strict inequality) as !== checks for both value and type without type conversion
*/

// Objects are mutable in JavaScript i.e. their properties can be changed even if the object is declared with const.

var myDog = {
    "name": "Coder",
    "legs": 4,
    "tails": 1,
    "friends": ["freeCodeCamp Campers"]
}

var legCount = myDog.legs;
var friendCircle = myDog["friends"]

console.log(legCount);
console.log(friendCircle);

myDog.name = "Happy Coder"; // Updating property
console.log(myDog.name);

myDog.bark = "woof"; // Adding new property
console.log(myDog["bark"]);

function phoneticLookup(val) {

    var result = "";

    var lookup = {
        "alpha": "Adams",
        "bravo": "Boston",
        "charlie": "Chicago",
        "delta": "Denver",
        "echo": "Easy",
        "foxtrot": "Frank"
    }

    result = lookup[val];

    return result; 

    switch(val) {
        case "alpha":
            result = "Adams";
            break;
        case "bravo":
            result = "Boston";
            break;
        case "charlie":
            result = "Chicago";
            break;
        case "delta":
            result = "Denver";
            break;
        case "echo":
            result = "Easy";
            break;
        case "foxtrot":
            result = "Frank";
            break;
        default:
            result = "";
            break;
    }
}

console.log(phoneticLookup("charlie"));

var myObj = {
    gift: "pony",
    pet: "kitten",
    bed: "sleigh"
}

function checkObj(checkProp) {
    if (myObj.hasOwnProperty(checkProp)) {
        return myObj[checkProp];
    }
    else {
        return "Not Found";
    }
}

console.log(checkObj("gift"));
console.log(checkObj("house"));

var myMusic = [
    {
        "artist": "Billy Joel",
        "title": "Piano Man",
        "release_year": 1973,
        "formats": [
            "CD",
            "8T",
            "LP"
        ],
        "gold": true
    },
    {
        "artist": "Queen",
        "title": "Bohemian Rhapsody",
        "release_year": 1975,
        "formats": [
            "CD",
            "Vinyl",
            "Digital"
        ]
    }
]

var myStorage = {
    "car": {
        "inside": {
            "glove box": "maps",
            "passenger seat": "crumbs"
        },
        "outside": {
            "trunk": "jack"
        }
    }
}

console.log(myStorage.car.inside);
console.log(myStorage.car.inside["glove box"]);   // because of space in property name, we use bracket notation
console.log(myStorage.car.outside.trunk);

var myPlants = [
    {
        type: "flowers",
        list: [
            "rose",
            "tulip",
            "dandelion"
        ]
    },
    {
        type: "trees",
        list: [
            "fir",
            "pine",
            "birch"
        ]
    }
]

console.log(myPlants[1].list[1]);

var collection = {
    "2548": {
        "album": "Slippery When Wet",
        "artist": "Bon Jovi",
        "tracks": [
            "Let It Rock",
            "You Give Love a Bad Name"
        ]
    },
    "2468": {
        "album": "1999",
        "artist": "Prince",
        "tracks": [
            "1999",
            "Little Red Corvette"
        ]
    },
    "1245": {
        "artist": "Robert Palmer",  
        "tracks": []
    },
    "5439": {
        "album": "ABBA Gold"
    }
}

var collectionCopy = JSON.parse(JSON.stringify(collection)); // Deep copy of collection object

function updateRecords(id, prop, value) {

    if (value === ""){
        delete collection[id][prop];
    }
    else if (prop === "tracks") {
        collection[id][prop] = collection[id][prop] || []; // Create tracks array if it doesn't exist. First check if tracks property exists, if exists then use it else assign empty array
        collection[id][prop].push(value);  // Add value to tracks array
    }
    else {
        collection[id][prop] = value; // Update or set the property
    }

    return collection;
}

console.log(updateRecords(5439, "artist", "ABBA"));
console.log(updateRecords(2548, "tracks", "Here I am"));
console.log(updateRecords(1245, "tracks", "Addicted to Love"));
console.log(updateRecords(2468, "album", ""));

var myArray = [];

var i = 0;
while (i < 5) {
    myArray.push(i);
    i++;
}

console.log(myArray);

for (var i = 10; i > 0; i -= 2) {
    myArray.push(i);
}

console.log(myArray);

function multiplyAll(arr) {
    var product = 1;

    for (var i = 0; i < arr.length; i++) {
        for (var j = 0; j < arr[i].length; j++) {
            product *= arr[i][j];
        }
    }

    return product;
}

console.log(multiplyAll([[1,2],[3,4],[5,6,7]]));

var contacts = [
    {
        "firstname": "Akira",
        "lastname": "Laine",
        "number": "0543236543",
        "likes": ["Pizza", "Coding", "Brownie Points"]
    },
    {
        "firstname": "Harry",
        "lastname": "Potter",
        "number": "0994372684",
        "likes": ["Hogwarts", "Magic", "Hagrid"]
    },
    {
        "firstname": "Sherlock",
        "lastname": "Holmes",
        "number": "0487345643",
        "likes": ["Intriguing Cases", "Violin"]
    },
    {
        "firstname": "Kristian",
        "lastname": "Vos",
        "number": "unknown",
        "likes": ["JavaScript", "Gaming", "Foxes"]
    }
];

function lookupProfile(name, prop) {
    for (var i = 0; i < contacts.length; i++) {
        if (contacts[i].firstname === name) {
            return contacts[i][prop] || "No such property";
        }
    }
    return "No such contact";
}

console.log(lookupProfile("Akira", "likes"));
console.log(lookupProfile("Sherlock", "address"));
console.log(lookupProfile("Bob", "number"));

console.log(Math.floor(Math.random() * 50)) // Random whole number between 0 and 49

// Get a random whole number between min and max (inclusive)
function randomRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

console.log(randomRange(20, 50));

// Ternary operator
// condition ? expressionIfTrue : expressionIfFalse

function checkEqual(a, b) {
    a > b ? console.log("a is greater") : console.log("b is greater or equal");
}

checkEqual(5, 10);
checkEqual(15, 10);

function checkSign(num) {
    return num > 0 ? "positive" : num < 0 ? "negative" : "zero";
}

console.log(checkSign(10));
console.log(checkSign(-5));
console.log(checkSign(0));  

// object.freeze() prevents modification to existing properties and addition of new properties to an object.

function freezeObj() {
    const MATH_CONSTANTS = {
        PI: 3.14
    };

    Object.freeze(MATH_CONSTANTS);

    try {
        MATH_CONSTANTS.PI = 99;
    } catch(ex) {
        console.log(ex);
    }

    return MATH_CONSTANTS.PI;
}

const PI = freezeObj();
console.log(PI);

// Arrow function - Whenever one function takes another function as an argument or returns a function, we can use arrow function syntax.

const magic = (arr1, arr2) => arr1.concat(arr2).map(num => num * 2);

console.log(magic([1, 2], [3, 4, 5]));

const realNumberArray = [4, 5.6, -9.8, 3.14, 42, -2.3, 0];

const squareList = (arr) => {
    const squaredIntegers = arr.filter(num => Number.isInteger(num) && num > 0).map(x => x ** 2);
    return squaredIntegers;
}

console.log(squareList(realNumberArray));

// Rest operator - represents an indefinite number of arguments as an array

const sum = (function() {
    return function sum(x, y, z) {
        const args = [x, y, z];
        return args.reduce((a, b) => a + b, 0);
    };
})();

console.log(sum(1, 2, 3));

// Same can be written using rest operator

const sumRest = (function() {
    return function sum(...args) {
        return args.reduce((a, b) => a + b, 0);
    };
})();

console.log(sumRest(1, 2, 3, 4, 5));

// Spread operator - allows an iterable such as an array to be expanded in places where zero or more arguments or elements are expected

const arr1 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY'];
let arr2;

(function() {
    // arr2 = arr1; // Without spread operator, arr2 is a reference to arr1
    arr2 = [...arr1]; // Using spread operator to create a shallow copy of arr1
    arr1[0] = 'potato';
})();

console.log(arr2);
console.log(arr1);

// Destructuring assignment - syntax that allows unpacking values from arrays or properties from objects into distinct variables

const voxel = {x: 3.6, y: 7.4, z: 6.54};

const {x: a, y: b, z: c} = voxel; // Assigning to new variable names a, b, c

const LOCAL_FORECAST = {
    today: {min: 72, max: 83},
    tomorrow: {min: 73.3, max: 84.6}
}

function getMaxOfTomorrow(forecast) {
    const {tomorrow: {max: maxOfTomorrow}} = forecast;
    return maxOfTomorrow;
}

console.log(getMaxOfTomorrow(LOCAL_FORECAST));

const source = [1, 2, 3, 4, 5, 6];

function removeFirstTwo(list) {
    const [ , , ...arr] = list;
    return arr;
};

const arr = removeFirstTwo(source);

console.log(arr);
console.log(source);

const stats = {
    max: 56.78,
    standard_deviation: 4.34,
    median: 34.54,
    mode: 23.87,
    min: -0.75,
    average: 35.85
};

const half = (function() {
    return function half({max, min}) {
        return (max + min) / 2.0;
    };
})();

console.log(half(stats));

// Template literals - string literals allowing embedded expressions like $, multi-line strings, and string interpolation

const person = {
    name: "John",
    age: 30
}

const greeting = `Hello, my name is ${person.name}!
I am ${person.age} years old.`;

console.log(greeting);

const result = {
    success: ["max-length", "no-amd", "prefer-arrow-functions"],
    failure: ["no-var", "var-on-top", "linebreak"],
    skipped: ["no-extra-semi", "no-dup-keys"]
};

function makeList(arr) {
    const resultDisplayArray = [];
    for (let i = 0; i < arr.length; i++) {
        resultDisplayArray.push(`<li class = "text-warning">${arr[i]}</li>`);
    }

    return resultDisplayArray;
}

console.log(makeList(result.failure));

// const createPerson = (name, age, gender) => {
//     return {
//         name: name,
//         age: age,
//         gender: gender
//     };
// };

const createPerson = (name, age, gender) => ({name, age, gender})

console.log(createPerson("Alice", 25, "female"));

// Class

class SpaceShuttle {
    constructor(targetPlanet) {
        this.targetPlanet = targetPlanet;
    }
}

var zeus = new SpaceShuttle('Jupiter');
console.log(zeus.targetPlanet);

// _ Prefixing an underscore to a property name is a convention to indicate that the property is intended to be private.
function makeClass() {
    class Thermostat {
        constructor(fahrenheit) {
            this._temp = 5/9 * (fahrenheit - 32);
        }

        get temperature() {
            return this._temp;
        }
        set temperature(updatedTemp) {
            this._temp = updatedTemp;
        }
    }

    return Thermostat;
}

const Thermostat = makeClass();
const thermos = new Thermostat(76);
let temp = thermos.temperature;
thermos.temperature = 26;
temp = thermos.temperature;

console.log(temp);