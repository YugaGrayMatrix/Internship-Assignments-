// Creating array
let numbers = [2, 4, 8, 12, 16];
// Printing array
console.log(numbers);

// Creating and Initializing an array with values
var arrayWithConstructor = new Array(10, 20, 30);

console.log("Created array with keyword");
console.log(arrayWithConstructor, "\n");

// Creating an Array and Initializing with Values
var techArray = ["HTML", "CSS", "JS"];

console.log("Accessing Array Elements");
console.log(techArray[0]);
console.log(techArray[1], "\n");

// Accessing Last Array Elements
var lastItem = techArray[techArray.length - 1];

console.log("accessing last element of array");
console.log("Last Item: ", lastItem, "\n");

var modifiableArray = ["HTML", "CSS", "JS"];
console.log(modifiableArray);

console.log("modifing array");
modifiableArray[1] = "Bootstrap";
console.log(modifiableArray, "\n");

console.log("adding element in front and back of the array");
var pushUnshiftArray = ["HTML", "CSS", "JS"];

// Add Element to the end of Array
pushUnshiftArray.push("Node.js");

// Add Element to the beginning
pushUnshiftArray.unshift("Web Development");

console.log(pushUnshiftArray, "\n");

console.log("getting length of array");
var lengthSourceArray = ["HTML", "CSS", "JS"];

var arrayLength = lengthSourceArray.length;

console.log("Array Length: " + arrayLength, "\n");

console.log("Increase and Decrease the Array Length");
var resizedArray = ["HTML", "CSS", "JS"];

// Increase the array length to 7
resizedArray.length = 7;

console.log("After Increasing Length: ", resizedArray);

// Decrease the array length to 2
resizedArray.length = 2;
console.log("After Decreasing Length: ", resizedArray, "\n");

console.log("Itr throw array");
var loopArray = ["HTML", "CSS", "JS"];

// Iterating through for loop
for (let i = 0; i < loopArray.length; i++) {
  console.log(loopArray[i]);
}
console.log("\n");

var forEachSourceArray = ["HTML", "CSS", "JS"];
const visitedItems = [];

// Iterating through forEach loop
function logArrayItem(item) {
  visitedItems.push(item);
  console.log(item);
}

forEachSourceArray.forEach(logArrayItem);

console.log("Concatenate both arrays");
var frontendArray = ["HTML", "CSS", "JS", "React"];
var backendArray = ["Node.js", "Express.js"];

let concatenatedArray = frontendArray.concat(backendArray);

console.log("Concatenated Array: ", concatenatedArray, "\n");

console.log("Convert array ot String", "\n");
var stringifiableArray = ["HTML", "CSS", "JS"];
var arrayAsString = stringifiableArray.toString();

console.log(arrayAsString, "\n");

console.log("Check type of array");
var typeCheckArray = ["HTML", "CSS", "JS"];
var typeofResult = typeof typeCheckArray;

console.log(typeofResult, "\n");

const courses = ["HTML", "CSS", "Javascript"];
const isArrayCheck = Array.isArray(courses);
const instanceOfArrayCheck = courses instanceof Array;

console.log("Using Array.isArray() method: ", isArrayCheck);
console.log("Using instanceof method: ", instanceOfArrayCheck);

export {
  arrayAsString,
  arrayLength,
  arrayWithConstructor,
  backendArray,
  concatenatedArray,
  courses,
  forEachSourceArray,
  frontendArray,
  instanceOfArrayCheck,
  isArrayCheck,
  lastItem,
  logArrayItem,
  loopArray,
  modifiableArray,
  numbers,
  pushUnshiftArray,
  resizedArray,
  stringifiableArray,
  techArray,
  typeCheckArray,
  typeofResult,
  visitedItems,
};
