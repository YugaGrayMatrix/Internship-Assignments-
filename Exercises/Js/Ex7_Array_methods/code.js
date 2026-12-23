const sum = [10, 20, 30].reduce((acc, num) => acc + num, 0); // 60

const orders = [
  { id: "ordId75", cost: 50, paymentStatus: true },
  { id: "ordId78", cost: 120, paymentStatus: false },
  { id: "ordId79", cost: 80, paymentStatus: true },
];

const mapping = orders.map((order) => order.id);
console.log("mapping", mapping);

var filtering = orders.filter((order) => order.cost >= 80);
console.log("filter on price", filtering);

var filtering = orders.filter((order) => order.paymentStatus);
console.log("filter on order", filtering);

const sum1 = orders.reduce((acc, order) => acc + order.cost, 0);
console.log("summation is =", sum1);

const finder = orders.find((order) => order.cost < 60);
console.log("finder finds first appearance", finder);

const hasLoop = orders.some((order) => order.paymentStatus === false);
console.log(hasLoop);

const hasLoop2 = orders.every((order) => order.cost >= 50);
console.log(hasLoop2);

const Each = orders.forEach((order) => (order.cost = order.cost - 10));
console.log(orders);
