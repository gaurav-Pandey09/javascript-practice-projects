/* console.log('Hello World!');

//Scopes

let globalScope = 'Global';

greet();

function greet() {
    let functionScope = 'Function';

    if(true) {
        let blockScope = 'Block';
        console.log('Inside the block');
        console.log(`${globalScope}, ${functionScope}, ${blockScope}`);
    }
    console.log('Inside the function');
    console.log(`${globalScope}, ${functionScope}`);Interview practice / DSA : 45 minutes
}

console.log('Outside the function');
console.log(`${globalScope}`);

//var is the implicit type of a variable for example:

if(true) {
    variable = 10;
}

console.log(variable);

//Hoisting is a javascript behavior where functions and variable declarations are move to the top of their respective scopes during the compilation phase.
//NOTE: 'let' does not allow hoisting

//function hoisting

myFunction();
function myFunction() {
    console.log('Hoisting');
}

x = 10;
console.log(x);
var x;

//JSON: Javascript Object Notation is a lightweight data interchange format
//JSON is consists of key-value pair.


//Variable are used to store data. Example: var(this is a variable) count = 10;

//var creates a function-scoped variable 
example();
function example() {
    if(true) {
        var count = 10;
        console.log('Inside the block scope', count);
    }
    console.log('Inside the function scope', count);
}

// let is block-scoped
//const can be assigned value once and its value cannot be changed afterwords (it is also block-scoped)



//A date type defines the type of a variable. Eg: boolean, string, numbers, array, etc.

//There are two types of data types:
// primitive(can hold only 1 value):number, string, number, boolean, null, undefined 
// non-primitive(can hold multiple values): array, objects, set, function, regex, date


//undefined: When a variable is declared but has not been assigned a value, it is automatically initialized with undefined
let undefinedVariable;
console.log(undefinedVariable);

//null: null variable are intentionally assigned the null value
let nullVariable = null;
console.log(nullVariable);

//typeof operator is used to determine the type of each variable
console.log(typeof nullVariable);
console.log(typeof undefinedVariable);

//Type coercion is the automatic conversion of values from one date type to another during certain operation or comparisons
let string = '42';
let number = 42;
let boolean = true;
let nullValue = null;

console.log(string + number); //output: '4242'
console.log(number + boolean); //output: 43
console.log(string + nullValue); //output:42null
console.log(number + nullValue); //output: 42
console.log(number + undefinedVariable); //output: NaN
console.log(string + undefinedVariable); //output: 42undefined


// Short circuit evaluation: It stops the execution as soon as the result can be determined without evaluating the remaining sub-expression

let result = false && someFunction();
console.log(result); //output: false

let result2 = true || someFunction();
console.log(result2) //output: true

//Loose Equality(==) operator compares two values for equality after performing the type coercion
console.log(1 == '1'); //output: true
console.log(true == 1); //output: true

//Strict Equality(===) operator compares two values for the equality without performing type coercion
console.log(1 === '1'); //output: false
console.log(true === 1); //output: false


//Spread operator(...) is used to expand or spread elements from an iterable (such as an array, string, object) into individual elements

//Converting a String into an Array
const word = "Hello";
const characters = [...word];

console.log(characters); 
// Output: ['H', 'e', 'l', 'l', 'o']

// Passing String Characters as Function Arguments
function greet(a, b, c) {
  console.log(`First: ${a}, Second: ${b}, Third: ${c}`);
}

const str = "XYZ";
greet(...str); 
// Output: First: X, Second: Y, Third: Z

//Combining Strings with Arrays
const prefix = ['A', 'B'];
const word2 = "CD";

const combined = [...prefix, ...word2, 'E'];
console.log(combined); 
// Output: ['A', 'B', 'C', 'D', 'E']

//Spreading a String into an Object
const word3 = "Hi";
const stringObject = { ...word3 };

console.log(stringObject);
// Output: { 0: 'H', 1: 'i' }

//Copying an Array (Shallow Copy)
const original = ['apple', 'banana'];
const copy = [...original];

copy.push('cherry');
console.log(original); // ['apple', 'banana'] -> Remains unchanged
console.log(copy);     // ['apple', 'banana', 'cherry']

//Combining & Merging Arrays
const fruits = ['apple', 'banana'];
const veggies = ['carrot', 'potato'];

// Merging arrays together
const food = [...fruits, ...veggies]; 
// Output: ['apple', 'banana', 'carrot', 'potato']

// Injecting new items on the fly
const extendedFood = ['kiwi', ...fruits, 'broccoli'];
// Output: ['kiwi', 'apple', 'banana', 'broccoli']

//Passing Array Elements as Function Arguments
const scores = [45, 99, 12, 88];

// Math.max expects separate numbers: Math.max(45, 99, 12, 88)
const highestScore = Math.max(...scores); 

console.log(highestScore); // 99

//Converting Iterables into Arrays
const word4 = "JS";
const letters = [...word4]; 

console.log(letters); // ['J', 'S']


//Rest operator: The rest operator is used in function parameters to collect all remaining arguments into an array
display(1,2,3,4,5);

function display(first, second, ...restArguments) {
    console.log(first);
    console.log(second);
    console.log(restArguments);
}


//Callback function: It is a function that is passed as a argument to a another function
function add(x, y) {
    return x + y;
}

function display(a, b, operation) {// operation is a callback function
    let result = operation(a, b);
    console.log(result);
}

display(10, 5, add);

// Higher order function;
// 1: Take one or more functions as arguments(callback function) OR
// 2: Return a function as a result
//Example 1:
function hof(func) {// func: callback function, // hof: higher order function
    func();
}
hof(sayHello);
function sayHello() {
    console.log("Hello");
}

//Example 2:
function createAdder(number) {
    return (value) => {
        return value + number;
    }
}
const addFive = createAdder(5);
console.log(addFive(2));

//Parameters are the placeholders defined in the function declaration
function multiply(a, b){ //a and b are the parameters
    console.log(a*b);
}
//Arguments are the actual values passed to a function when it is invoked or called
multiply(3, 6) //3 and 4 are arguments

//Names arguments
let person = {
    name: 'Gaurav',
    role: 'Learner'
}
function greet (person) {
    console.log( `${person.name} ${person.role}`);
}
greet(person);

//Arguments object
sum(1,2,3);
function sum() {
    console.log(arguments[0]);
    console.log(arguments[1]);
    console.log(arguments[2]);
    console.log(arguments.length);
    console.log(arguments[0] + arguments[1] + arguments[2]);
}

// In JS, default parameters allow us to specify default values for function parameters
function greet(name = 'Happy') {
    console.log(`Hello ${name}!`);
}
greet();
greet('Gaurav');


// Currying in JS transforms a function with multiple arguments int a nested series of function each taking a single arguments
// Advantage: Reusability, modularity, and specialization. Big complex functions with multiple arguments can be broken down into small, reusable function with fewer arguments
//Example: Regular function that takes two arguments and returns their product
function multiply2(a, b) {
    return a * b;
}

//Curried version of the multiply function
function curriedMultiply(a){
    return (b) => {
        return a * b;
    }
}
const double = curriedMultiply(2);
console.log(double(5)); 

//call, apply and bind are three methods in JS that are used to work with functions and control how they are invoked and what context they operate
//These methods provide a way to manipulate the 'this' value and pass arguments to functions
//Example:
//Defining a function that uses the 'this' context and an argument
function sayHello(message){
    console.log(`${message}, ${this.name}`);
}
const person = {name: 'Happy'};

//1. call - using the 'call' method to invoke the function with a specific context and argument
sayHello.call(person, 'Hello');
//output: "Hello, Happy";
//2. apply - using the 'apply' method to invoke the function with a specific context and an array of arguments
sayHello.apply(person, ['Hi']);
//output: "Hi, Happy"
//3. bind - using the 'bind' method to create a new function with a specific context(not invoking it immediately)
const greetPerson = sayHello.bind(person);
greetPerson('Greetings');
//output: "Greeting, Happy"
*/
//An object is a data type that allows you to store key-value pairs.
let person2 = {
    name:'Gaurav',
    hobbies: ['learning', 'football', 'coding'],
    greet: function () {
        console.log('Name:' + this.name);
    }
}

person2.greet();
