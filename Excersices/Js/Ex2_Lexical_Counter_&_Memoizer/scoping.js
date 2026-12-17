//code 1
const user = "Global Alice";

function printUser() {
  console.log(user);
}

function runApp() {
  const user = "Local Bob";
  console.log(user);
  printUser(); // This will log "GLobal Alice" bcoz it has been called here but not created inside runApp, so its lexical parent will be Global which contain Global alice.
}

runApp(); // Output: "Global Alice"

//code 2
var b = 10;

function a() {
  function c() {
    console.log("local b:", b);
  }
  c();
}

a();
var b = 20;
console.log("global b:", b);

export { a, b, printUser, runApp, user };