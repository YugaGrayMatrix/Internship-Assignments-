let nameObj = {
  name: "Tony",
};

let PrintName = {
  name: "steve",
  sayHi: function (age) {
    console.log(this.name + " age is " + age);
  },
};

const newFunc = PrintName.sayHi.bind(nameObj, 26);
newFunc();

// PrintName.sayHi.bind(nameObj, 26)()

PrintName.sayHi.call(nameObj, 24);
PrintName.sayHi.apply(nameObj, [22]);


export {nameObj, PrintName, newFunc}