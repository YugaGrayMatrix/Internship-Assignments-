console.log(
  "Object is group of key-value pairs. It value consist of primitive data types, arrays, other objects and functions(methods)."
);
console.log(
  "Object is mutable and dynamic* in nature. Dynamic:- It means we can add, modify and delete properties."
);
console.log("Object can not be null or undefined.");

console.log("Normal object creation");
var objectLiteral = {
  name: "Sourav",
  age: 23,
  job: "Developer",
};
console.log(objectLiteral);

console.log("\nObject creation using new keyword");

var objectFromConstructor = new Object();
((objectFromConstructor.name = "Sourav"),
  (objectFromConstructor.age = 23),
  (objectFromConstructor.job = "Developer"));

console.log(objectFromConstructor);

console.log("\n Following are the basic operations on objects");

console.log("i) Accessing object properties");
var objectForOperations = { name: "Ram", age: 23 };

// Using Dot Notation
console.log(objectForOperations.name);

// Using Bracket Notation
console.log(objectForOperations["age"]);

console.log("\n ii) Modifying object properties");

console.log(objectForOperations);

objectForOperations.age = 23;
console.log(objectForOperations);

console.log("\n iii) Adding new properties to an object");
objectForOperations.phone = 8352303041;

//another method
// objectForOperations["phone"] = 8352303042;

console.log(objectForOperations);

console.log("\n iv) Deleting properties from an object");
delete objectForOperations.phone;
console.log(objectForOperations);

console.log("\n v) Checking if a property exists in an object");
if ("name" in objectForOperations) {
  console.log("Property exists");
}
// method 2
console.log("name" in objectForOperations);

// method 3
console.log(objectForOperations.hasOwnProperty("name"));

console.log("\n vi) Merging two objects");
var objectToMerge = { phone: 8352303040, address: "Mumbai" };

//method 1
var mergedObjectWithAssign = Object.assign(
  objectForOperations,
  objectToMerge
);

//method 2
var mergedObjectWithSpread = { ...objectForOperations, ...objectToMerge };
console.log(mergedObjectWithAssign);
console.log(mergedObjectWithSpread);

console.log("\n vii) length of an object");

console.log(Object.keys(objectForOperations).length);

export {
  mergedObjectWithAssign,
  mergedObjectWithSpread,
  objectForOperations,
  objectFromConstructor,
  objectLiteral,
  objectToMerge,
};
