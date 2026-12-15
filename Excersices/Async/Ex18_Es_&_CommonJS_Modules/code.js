console.log("Following code will show different output in different modules")

console.log("file name:- counter.js")

export let count = 0;

export default function increment() {
  count++;
}


console.log("ESJ environment")
console.log("import increment, { count } from ./counter.js;")

console.log("increment()")
console.log("console.log(count) ---- (1)")

let counter = 0;

function incrementer() {
  count++;
  module.exports.counter = counter;
}

// module.exports = { counter, incrementer };

console.log("CommonJS environment")
console.log("required(counter)")
console.log("required(counter)")

console.log("counterFunc()")                // 1 (updated property on exported object)
console.log("console.log(count) ---- (0)")  // 0 (copied primitive value from when destructured)
