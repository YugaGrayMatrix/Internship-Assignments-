const colors = ["red", "green", "blue"];

const [first, second] = colors;
console.log(first); // "red"
console.log(second); // "green"

// Skip items with commas, or set a default value
const [, , third] = colors;
console.log(third); // "blue"

console.log(
  "NOTE:- If we call element out of arr length then it will throw undefined"
);

// but this won't permanently change the array, it just creates a new variable with the value of the forth item in the array
const [firstColor, secondColor, thirdColor, fourth = "yellow"] = colors;
console.log(fourth); // "yellow"

console.log(colors);

const user = {
  firstName: "Yug",
  location: "Thane",
};

const { firstName, location, role = "Developer" } = user;
console.log(firstName); // "Yug"
console.log(location); // "Thane"
console.log(role); // "Developer" (default used since 'role' wasn't on user)

console.log(user);
// Rename while destructuring
// const { firstName: name } = user;
const { firstName: name } = user;
console.log(name); // "Yug"

// const baseCart = ["Shoes", "T-Shirt"];
// const fullCart = [...baseCart, "Cap"]; // ["Shoes", "T-Shirt", "Cap"]

// const user1 = { firstName: "Yug", location: "Thane" };
// const updatedUser = { ...user1, location: "Mumbai" }; // Overrides 'location'
// console.log(updatedUser); // { firstName: "Yug", location: "Mumbai" }

// const nums = [10, 20, 30];
// console.log(Math.max(...nums)); // 30 (same as Math.max(10, 20, 30))

export {
  colors,
  first,
  firstColor,
  firstName,
  fourth,
  location,
  name,
  role,
  second,
  secondColor,
  third,
  thirdColor,
  user,
};