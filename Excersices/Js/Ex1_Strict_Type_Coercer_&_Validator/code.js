console.log("\nLogging all primitive data types\n");

var numberValue = 42;
console.log(numberValue, " = ", "I am integer", typeof numberValue);

var floatValue = 3.14;
console.log(floatValue, " = ", "I am float", typeof floatValue);

var boolean = true;
console.log(boolean, " = ", "I am", typeof boolean);

var string = "Hello, World!";
console.log(string, " = ", "I am string", typeof string);

var newValue;
console.log(newValue, " = ", "I am undefined", typeof newValue);

var nullValue = null;
console.log(nullValue, " = ", "I am null", typeof nullValue);

var symbol1 = Symbol("Unique Identifier");
console.log(symbol1, " = ", "I am", typeof symbol1);

var symbol2 = Symbol("Unique Identifier");
console.log(symbol2, " = ", "I am", typeof symbol2);

if (symbol1 !== symbol2) {
  console.log("symbol1 and symbol2 are not equal only their label matched");
}

console.log(
  "is symbol label/description same or equal ? =>",
  symbol1.description === symbol2.description
);

console.log("\nLogging all non-primitive data types");

var objValue = {
  name: "Amit",
  age: 25,
};
console.log(objValue, " = ", "I am", typeof objValue);

var arrValue = [1, 2, 3, 4, 5];
console.log(arrValue, " = ", "I am array of type", typeof arrValue);

var funcName = () => {
  console.log("I am a function");
};
console.log(funcName(), " = ", "I am", typeof funcName);

// coercion
console.log("\nchecking coercion...");
var num = 42;
var str = "42";
console.log(num === parseInt(str), " = ", "Strict equality check");
console.log(num == str, " = ", "Loose equality check");

console.log("loose eql check btwn null & undefined is =>", null == undefined);

console.log("5 > 3 > 2 =>", 5 > 3 > 2);

const strictEqualityResult = num === parseInt(str, 10);
const looseEqualityResult = num == str;
const nullUndefinedLooseResult = null == undefined;
const chainedComparisonResult = 5 > 3 > 2;

export {
  arrValue,
  boolean,
  chainedComparisonResult,
  floatValue,
  funcName,
  looseEqualityResult,
  newValue,
  nullUndefinedLooseResult,
  nullValue,
  num,
  numberValue,
  objValue,
  str,
  strictEqualityResult,
  string,
  symbol1,
  symbol2,
};