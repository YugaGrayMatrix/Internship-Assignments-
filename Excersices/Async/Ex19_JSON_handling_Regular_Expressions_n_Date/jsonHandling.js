import lodash from "lodash";

console.log("only the top-level properties are copied, while nested objects or arrays still reference the original memory location");

var employee = {
    eid: "E102",
    ename: "Jack",
    location:
    {
        city: "New York"
    },
    salary: 50000
};

console.log("Employee=> ", employee);

// Shallow copy
var newEmployee = { ...employee };    
console.log("New Employee=> ", newEmployee);

console.log("---------After modification----------");
newEmployee.ename = "Beck";
newEmployee.location.city = "Los Angeles";

console.log("Employee=> ", employee);        
console.log("New Employee=> ", newEmployee);


console.log(" creates a completely independent copy of the object, including all nested objects or arrays\n")

var employee = {
    eid: "E102",
    ename: "Jack",
    eaddress: "New York",
    salary: 50000
}
var newEmployee = JSON.parse(JSON.stringify(employee));
console.log("Employee=> ", employee);
console.log("New Employee=> ", newEmployee);
console.log("\nAfter modification\n");
newEmployee.ename = "Beck";
newEmployee.salary = 70000;
console.log("Employee=> ", employee);
console.log("New Employee=> ", newEmployee);

 
console.log("This method helps in the deep cloning of an object and also clones the non-serializable(Functions, methods, undefined, and symbols) properties which were a limitation in the JSON.stringify() approach.")

//using lodash

var employee = {
    eid: "E102",
    ename: "Jack",
    eaddress: "New York",
    salary: 50000,
    bonus: 500,
    details: Symbol(50500)
}
 
 
const copied = lodash.cloneDeep(employee);
 
console.log("Before")
 
console.log("Emp\n", employee)
console.log("copy\n", copied)
 
console.log("after operations")
copied.details = Symbol(30000)
 
console.log("Emp\n", employee)
console.log("copy\n", copied)
