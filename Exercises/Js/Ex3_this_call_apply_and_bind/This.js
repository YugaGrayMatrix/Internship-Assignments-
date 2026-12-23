const user = {
  firstName: "Yug",
  location: "Thane",

  welcome: function () {
    console.log(this.firstName, "Welcome to GrayMatrix");
    console.log("following is this logs", this);
  },
};

user.welcome();
user.firstName = "sam";
user.welcome();

function test() {
  console.log(this); //usually this points to global environment
}

test();
//this points to current context
//Works in objects only

export {test, user}