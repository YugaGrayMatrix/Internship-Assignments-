console.log(
  "Object is group of key-value pairs. It value consist of primitive data types, arrays, other objects and functions(methods)."
);
console.log(
  "Object is mutable and dynamic* in nature. Dynamic:- It means we can add, modify and delete properties."
);
console.log("Object can not be null or undefined.");

console.log("Normal object creation");
var obj = {
  name: "Sourav",
  age: 23,
  job: "Developer",
};
console.log(obj);

console.log("\nObject creation using new keyword");

var obj = new Object();
((obj.name = "Sourav"), (obj.age = 23), (obj.job = "Developer"));

console.log(obj);

console.log("\n Following are the basic operations on objects");

console.log("i) Accessing object properties");
var obj = { name: "Ram", age: 23 };

// Using Dot Notation
console.log(obj.name);

// Using Bracket Notation
console.log(obj["age"]);

console.log("\n ii) Modifying object properties");

console.log(obj);

obj.age = 23;
console.log(obj);

console.log("\n iii) Adding new properties to an object");
obj.phone = 8352303041;

//another method
// obj["phone"] = 8352303042;

console.log(obj);

console.log("\n iv) Deleting properties from an object");
delete obj.phone;
console.log(obj);

console.log("\n v) Checking if a property exists in an object");
if ("name" in obj) {
  console.log("Property exists");
}
// method 2
console.log("name" in obj);

// method 3
console.log(obj.hasOwnProperty("name"));

console.log("\n vi) Merging two objects");
var obj2 = { phone: 8352303040, address: "Mumbai" };

//method 1
var mergedObj = Object.assign(obj, obj2);

//method 2
var mergedObj2 = { ...obj, ...obj2 };
console.log(mergedObj);
console.log(mergedObj2);

console.log("\n vii) length of an object");

console.log(Object.keys(obj).length);
