console.log("\nLogging all primitive data types\n")

var n = 42;
console.log(n, " = ", "I am integer", typeof(n))

var n = 3.14;
console.log(n, " = ", "I am float", typeof(n))

var n = true;
console.log(n, " = ", "I am", typeof(n))

var n = "Hello, World!";
console.log(n, " = ", "I am string", typeof(n))

var newValue;
console.log(newValue, " = ", "I am undefined", typeof(newValue))

var n = null;
console.log(n, " = ", "I am null", typeof(n))

var symbol1 = Symbol("Unique Identifier");
console.log(symbol1, " = ", "I am", typeof(symbol1));

var symbol2 = Symbol("Unique Identifier");
console.log(symbol2, " = ", "I am", typeof(symbol2));

if (symbol1 !== symbol2){
    console.log("symbol1 and symbol2 are not equal only their label matched")
}

console.log(symbol1.description === symbol2.description);

console.log("\nLogging all non-primitive data types")

var n = {
    name: "Amit",
    age: 25
};
console.log(n, " = ", "I am", typeof(n));

var n = [1, 2, 3, 4, 5];
console.log(n, " = ", "I am array of type", typeof(n));

var n = () => {
    console.log("I am a function");
};
console.log(n(), " = ", "I am", typeof(n));

// coercion
console.log("checking coercion")
var num = 42;
var str = "42";
console.log(num === parseInt(str), " = ", "Strict equality check");
console.log(num == str, " = ", "Loose equality check");

