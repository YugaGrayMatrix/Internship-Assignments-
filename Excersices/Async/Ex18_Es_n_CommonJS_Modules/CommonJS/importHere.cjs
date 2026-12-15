// main.cjs
console.log("In commonjs if we declare file with .ejs extension then that particular file will work by EsJ rules")

const counter = require("./counter.cjs");
const { count, increment } = require("./counter.cjs");

increment();
console.log("ran func", counter.count); // 1 (updated property on exported object)
console.log(count);         // 0 (copied primitive value from when destructured)

