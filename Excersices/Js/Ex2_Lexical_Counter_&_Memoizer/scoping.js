// //code 1
// const user = "Global Alice";

// function printUser() {
//   console.log(user); 
// }

// function runApp() {
//   const user = "Local Bob";
//   console.log(user);
//   printUser(); // Called inside runApp, NOT defined here
// }

// runApp(); // Output: "Global Alice"


//code 2
var b = 10;

function a(){
    function c(){
        console.log("local b:", b);
    }
    c();
}

var b = 20;
a();
console.log("global b:", b);
