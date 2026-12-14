// Creating array
let numbers = [2, 4 , 8, 12, 16];
//Printing array
console.log(numbers);
 
// Creating and Initializing an array with values
var a = new Array(10, 20, 30);
 
console.log("Created array with keyword")
console.log(a, "\n");
 
// Creating an Array and Initializing with Values
var a = ["HTML", "CSS", "JS"];
 
console.log("Accessing Array Elements")
console.log(a[0]);
console.log(a[1], "\n");
 
 
// Creating an Array and Initializing with Values
var a = ["HTML", "CSS", "JS"];
 
// Accessing Last Array Elements
var lst = a[a.length - 1];
 
console.log("accessing last element of array")
console.log("Last Item: ", lst, "\n");
 
var a = ["HTML", "CSS", "JS"];
console.log(a);
 
console.log("modifing array")
a[1]= "Bootstrap";
console.log(a, "\n");
 
 
console.log("adding element in front and back of the array")
// Creating an Array and Initializing with Values
var a = ["HTML", "CSS", "JS"];
 
// Add Element to the end of Array
a.push("Node.js");
 
// Add Element to the beginning
a.unshift("Web Development");
 
console.log(a, "\n");
 
 
console.log("getting length of array")
// Creating an Array and Initializing with Values
var a = ["HTML", "CSS", "JS"];
 
var len = a.length;
 
console.log("Array Length: " + len, "\n");
 
 
 
 
console.log("Increase and Decrease the Array Length")
// Creating an Array and Initializing with Values
var a = ["HTML", "CSS", "JS"]
 
// Increase the array length to 7
a.length = 7;
 
console.log("After Increasing Length: ", a);
 
// Decrease the array length to 2
a.length = 2;
console.log("After Decreasing Length: ", a, "\n")
 
 
console.log("Itr throw array")
// Creating an Array and Initializing with Values
var a = ["HTML", "CSS", "JS"];
 
// Iterating through for loop
for (let i = 0; i < a.length; i++) {
    console.log(a[i])
}
console.log("\n")
 
 
 
 
// Creating an Array and Initializing with Values
var a = ["HTML", "CSS", "JS"];
 
// Iterating through forEach loop
a.forEach(function myfunc(x) {
    console.log(x);
});
 
 
console.log("Concatenate both arrays")
var a = ["HTML", "CSS", "JS", "React"];
var b = ["Node.js", "Express.js"];
 
let concateArray = a.concat(b);
 
console.log("Concatenated Array: ", concateArray, "\n");
 
 
console.log("Convert array ot String", "\n")
var a = ["HTML", "CSS", "JS"];
 
console.log(a.toString(), "\n");
 
 
console.log("Check type of array")
var a = ["HTML", "CSS", "JS"];
 
console.log(typeof a, "\n");
 
 
const courses = ["HTML", "CSS", "Javascript"];
console.log("Using Array.isArray() method: ", Array.isArray(courses))
console.log("Using instanceof method: ", courses instanceof Array)
