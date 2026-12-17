//Hoisting

console.log(a); //undefined
hoistMe();
// console.log(b); //ReferenceError: not_declared_variable is not defined
console.log(hoistMe); // [Function: hoistMe]

var a = 7;
// let b = 8;

console.log(a, "'a' is normally logged"); //normal logging

function hoistMe() {
  console.log("I am hoisted function");
}

console.log(
  "Hoisting is possible due to sequential execution of code. JS scan the code and save it in memory called variable environment and then start execution on  known as thread of execution."
);

export { a, hoistMe };