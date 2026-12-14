console.log("only the top-level properties are copied, while nested objects or arrays still reference the original memory location");

let employee = {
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
let newEmployee = { ...employee };    
console.log("New Employee=> ", newEmployee);

console.log("---------After modification----------");
newEmployee.ename = "Beck";
newEmployee.location.city = "Los Angeles";

console.log("Employee=> ", employee);        
console.log("New Employee=> ", newEmployee);