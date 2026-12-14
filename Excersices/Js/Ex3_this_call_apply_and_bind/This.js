const user = {
    firstName : "Yug",
    location : "Thane",
 
    welcome: function(){
        console.log(this.firstName, "Welcome to GrayMatrix")
        console.log(this)
    }
}
 
// user.welcome()
// user.firstName = "sam"
// user.welcome()
 
function test() {
    console.log(this)
}
 
test()
//this points to current context
//Works in objects only