/*
for (let i = 1; i <= 10; i++) {
  if (i == 3 || i == 9) {
    continue;
  }
  console.log(i);

  */



/*
let X = 1;
let Y = 2;
let Z = 3;

if(X < Y  && Y < Z) {
    console.log("Both the conditions are true");
}
else if(X < Y  && Y > Z) {
    console.log("Only First condition is true" );
}

else if(X > Y  && Y < Z) {
    console.log("Only Second condition is true" );
}
else {
    console.log("Both conditions are fales" );
}
*/

/*

let X = 1;
let Y = 2;
let Z = 3;

if(X < Y  && Y < Z) {
    console.log("Both the conditions are true");
                     }
else {
    console.log("One of the conditions is false");
}
if(X < Y  && Y > Z) {
    console.log("Both the conditions are true");
    }
    else{
    console.log("Second conditions is false");
}

 if(X > Y  && Y < Z) {
    console.log("Both the conditions are true");
}
else {
    console.log("First condition is false" );
}
if(X > Y  && Y > Z) {
    console.log("Both the conditions are true");
}
else {
    console.log("Both conditions are false" );
}

*/




let num1 = 10;
let num2 = 20;
let num3 = 15;


if (num1 < num2 && num2 > num3) {
    console.log("Condition 1 is true: num1 < num2 && num2 > num3");
}

if (num1 < num3 && num2 > num3) {
    console.log("Condition 2 is true: num1 < num3 && num2 > num3");
} else {
    console.log("Condition 2 is false: num1 < num3 && num2 > num3");
}