/*
Length/Access → length, charAt, charCodeAt
Case → toUpperCase, toLowerCase
Search → indexOf, includes, startsWith, endsWith
Extract → slice, substring, substr
Modify → replace, replaceAll, trim, padStart, padEnd, repeat
Split/Join → split, join, concat

*/
/*
let x=[1,4,3,6,7,8,9,10];
let y = " I am Ammulu Paapa";
let z = "   Ammulu Studying at Bhashayam 3rd Grade    "
console.log(x.length);
console.log(x[2]);
console.log(y.length);
console.log(y.toLowerCase());
console.log(y.toUpperCase());
console.log(z.trim());  */
// even numbers finding ain string
/*
let numbers = [1,2,3,4,5,5,6,7,8,9,0,9,99]; 
numbers.forEach((num) => 
{ 
if(num%2==0)
    {
console.log("the even numbers in string are:" + num);  
    }
} 
);    */

/*
let name = "Hello World";
console.log(name);
console.log(name.indexOf("W")); 
console.log(name.substring(6,11));
console.log(name.substring(3,5));  
console.log(name.charAt(5));       */

/*
let text = "JavaScript";
console.log(text[0]);       // "J"
console.log(text.charAt(4)); // "S"
let name = "Hari Priya";
console.log(name.charAt(6));
let str = "I like Java";
console.log(str.replace("Java", "Ammulu")); // "I like JavaScript"  */

/*
//Searching
let str = "I love JavaScript";
console.log(str.indexOf("love"));   // 2
console.log(str.lastIndexOf("a"));  // 10
console.log(str.includes("Java"));  // true
console.log(str.startsWith("I"));   // true
console.log(str.endsWith("Script")); // true  */
/*
//Replacing
let str = "I like Java";
console.log(str.replace("Java", "JavaScript")); // "I like JavaScript"
// Replace all 
let msg = "ha ha ha";
console.log(msg.replaceAll("ha", "he")); // "he he he"  */
/*
//Trimming & Padding
let str = "   Hello   ";
console.log(str.trim());      // "Hello"
console.log(str.trimStart()); // "Hello   "
console.log(str.trimEnd());   // "   Hello"

let num = "5";
console.log(num.padStart(3, "0")); // "005"
console.log(num.padEnd(3, "0"));   // "500"  */
/*
//Splitting & Joining
let str = "apple,banana,orange";
let fruits = str.split(",");
console.log(fruits); // ["apple", "banana", "orange"]
console.log(fruits.join(" - ")); // "apple - banana - orange"  */
/*
//Character Access
let str = "JavaScript";
console.log(str.charAt(0));     // "J"
console.log(str.charCodeAt(0)); // 74 (Unicode value)
console.log(str[0]);            // "J"   */
/*
//Repeat & Concatenation
let str = "Hi!";
console.log(str.repeat(3)); // "Hi!Hi!Hi!"

let s1 = "Hello", s2 = "World";
console.log(s1.concat(" ", s2)); // "Hello World"  */
/*
//padStart()--  It pads the beginning of a string with another string until it reaches a desired length.

let str = "5";
console.log(str.padStart(3, "0")); // "005"
console.log(str.padStart(6, "*")); // "*****5"

//padEnd()--It pads the end of a string with another string until it reaches a desired length.

let str1 = "5";
console.log(str1.padEnd(3, "0")); // "500"
console.log(str1.padEnd(6, "*")); // "5*****"

let arr = [1, 2, 3];
let padded = arr.join(",").padStart(10, "0");
console.log(padded); // "000001,2,3"   */

let str = "5";
console.log(str.padStart(6, "*")); // "*****5"
console.log(str.padStart(5, "*")); // "*****5"
console.log(str.padStart(4, "*")); // "*****5"
console.log(str.padStart(3, "*")); // "*****5"
console.log(str.padStart(2, "*")); // "*****5"
console.log(str.padStart(1, "*")); // "*****5"
console.log(str.padEnd(1, "*")); // "5*****"
console.log(str.padEnd(2, "*")); // "5*****"
console.log(str.padEnd(3, "*")); // "5*****"
console.log(str.padEnd(4, "*")); // "5*****"
console.log(str.padEnd(5, "*")); // "5*****"
console.log(str.padEnd(6, "*")); // "5*****"
