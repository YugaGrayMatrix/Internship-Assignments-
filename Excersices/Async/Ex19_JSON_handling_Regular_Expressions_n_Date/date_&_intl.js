// Capture the current date and time
const nowDate = new Date();
const nowTime = nowDate.getTime()

// Format current date & time in IST (Asia/Kolkata)
const formattedDate = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
}).format(nowDate);

//another method to convert into local time
const istOffsetMs = (5 * 60 + 30) * 60 * 1000;
const istTime = new Date(nowTime + istOffsetMs);

// Format currency and compact numbers
const price = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
}).format(1499.5);

console.log(formattedDate);
console.log(istTime)
console.log(price);         // ₹1,499.50

