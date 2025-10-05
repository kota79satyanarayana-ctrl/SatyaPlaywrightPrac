/* 
Add/Remove → push, pop, shift, unshift, splice
Search → indexOf, includes, find, findIndex
Transform → map, filter, reduce
Sort/Reverse → sort, reverse
Utility → join, flat, fill, concat 
 */


// ***** Creating Arrays 
/*

let arr1 = [1, 2, 3];
let arr2 = new Array(5, 10, 15);
console.log(arr1, arr2); // [1,2,3] [5,10,15]

//adding and remove in array
let fruits = ["apple", "banana"];

// Add
fruits.push("orange");     // add at end
fruits.unshift("mango");   // add at start
console.log(fruits);       // ["mango","apple","banana","orange"]

// Remove
fruits.pop();              // remove last
fruits.shift();            // remove first
console.log(fruits);       // ["apple","banana"]

// ***** Extracting & Combining

let nums = [1, 2, 3, 4, 5];

console.log(nums.slice(1, 4));     // [2,3,4] (non-destructive)
nums.splice(2, 2, 99, 100);        // remove 2 items at index 2, insert 99 & 100
console.log(nums);                 // [1,2,99,100,5]
let more = [6, 7];
console.log(nums.concat(more));    // [1,2,99,100,5,6,7]   */
/*

// ***** Searching
let arr = [10, 20, 30, 20];

console.log(arr.indexOf(20));   // 1
console.log(arr.lastIndexOf(20)); // 3
console.log(arr.includes(30));  // true
console.log(arr.find(x => x > 15)); // 20 (first match)
console.log(arr.findIndex(x => x > 15)); // 1  */

// Iteration Methods
/*
let numbers = [1, 2, 3, 4];
// forEach
numbers.forEach(n => console.log(n * 2)); // 2,4,6,8
// map (returns new array)
let doubled = numbers.map(n => n * 2);
console.log(doubled); // [2,4,6,8]
// filter
let evens = numbers.filter(n => n % 2 === 0);
console.log(evens); // [2,4]
// reduce
let sum = numbers.reduce((total, n) => total + n, 0);
console.log(sum); // 10
// some / every
console.log(numbers.some(n => n > 3));   // true
console.log(numbers.every(n => n > 0));  // true    */

/*   
//****Sorting & Reversing
let arr = [40, 10, 30, 20];

console.log(arr.sort());        // [10,20,30,40] (lexical sort by default)
console.log(arr.reverse());     // [40,30,20,10]

// Numeric sort
arr.sort((a, b) => a - b);
console.log(arr);               // [10,20,30,40]    */

// converting

let arr = [1, 2, 3];
console.log(arr.join("-"));   // "1-2-3"
console.log(arr.toString());  // "1,2,3"

