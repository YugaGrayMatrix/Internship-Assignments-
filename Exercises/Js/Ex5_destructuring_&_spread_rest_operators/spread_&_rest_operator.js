const baseCart = ["Shoes", "T-Shirt"];
console.log(baseCart);
console.log();
const fullCart = ["Cap", ...baseCart]; // ["Cap", "Shoes", "T-Shirt"]

console.log(fullCart); // ["Cap", "Shoes", "T-Shirt"]

const user = { firstName: "Yug", location: "Thane" };
const updatedUser = { ...user, location: "Mumbai" }; // Overrides 'location'
console.log(updatedUser); // { firstName: "Yug", location: "Mumbai" }

const nums = [10, 20, 30];
console.log(Math.max(...nums));

// 2. Rest in array destructuring
const [head, ...tail] = [1, 2, 3, 4];
console.log(head); // 1
console.log(tail); // [2, 3, 4]

// 3. Rest in object destructuring
const order = { id: 101, total: 1499, paid: true, currency: "INR" };
const { total, ...orderDetails } = order;
console.log("orderTotal:", total);
console.log("Order Details:", orderDetails);

export {
  baseCart,
  fullCart,
  head,
  nums,
  order,
  orderDetails,
  tail,
  total,
  updatedUser,
  user,
};