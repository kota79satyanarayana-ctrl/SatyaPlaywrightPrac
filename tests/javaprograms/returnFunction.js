/*
function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("Satya")); // Hello, Satya!  */

//Function Expression -(Function stored in a variable)

const add = function(a, b) {
  return a + b;
};
console.log(add(5, 3)); // 8

//
const multiply = (a, b) => a * b;
console.log(multiply(4, 6)); // 24

//Default Parameters
function greet(name = "Guest") {
  return "Hello, " + name;
}

console.log(greet());      // Hello, Guest
console.log(greet("Ravi")); // Hello, Ravi

//Rest Parameters (...)  (Capture all extra arguments into an array)

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3, 4)); // 10

//Callback Functions  (Passing a function as an argument)

function calculate(a, b, operation) {
  return operation(a, b);
}

console.log(calculate(5, 3, (x, y) => x + y)); // 8
console.log(calculate(5, 3, (x, y) => x * y)); // 15

//Immediately Invoked Function Expression (IIFE) --(Runs immediately after definition)

(function() {
  console.log("I run automatically!");
})();

//Anonymous Functions-(Function without a name)

setTimeout(function() {
  console.log("Runs after 2 seconds");
}, 2000);