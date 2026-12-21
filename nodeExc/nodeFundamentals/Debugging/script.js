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