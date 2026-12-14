const sum = [10, 20, 30].reduce((acc, num) => acc + num, 0); // 60
 
const orders = [
  { id: 1, total: 50, paid: true },
  { id: 2, total: 120, paid: false },
  { id: 3, total: 80, paid: true }
];

const totals    = orders.map(o => o.total);                   // [50, 120, 80]
const paid      = orders.filter(o => o.paid);                 // [order 1, order 3]
const sum2      = orders.reduce((acc, o) => acc + o.total, 0);// 250
const bigOrder  = orders.find(o => o.total > 100);            // { id: 2, total: 120, paid: false }
const hasUnpaid = orders.some(o => !o.paid);                  // true
const allPaid   = orders.every(o => o.paid);                  // false


console.log("Totals:", totals);
console.log("Paid Orders:", paid);
console.log("Sum of Totals:", sum2);
console.log("Big Order:", bigOrder);
console.log("Has Unpaid Orders:", hasUnpaid);
console.log("All Orders Paid:", allPaid);