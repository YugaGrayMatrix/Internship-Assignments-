function counter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

var myCounter = counter();
console.log("My first counter", myCounter()); // 1
console.log("My first counter", myCounter()); // 2

var myCounter2 = counter();
console.log("My second counter", myCounter2()); // 1
console.log("My second counter", myCounter2()); // 2

export { counter, myCounter, myCounter2 };