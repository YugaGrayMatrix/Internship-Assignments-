const dateStr = "2026-12-15";
const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);

if (match) {
  const [, year, month, day] = match;
  console.log({ year, month, day }); // { year: "2026", month: "12", day: "15" }
}

// Test pattern boolean match and clean whitespace
const clean = "  hello   world  ".trim().replace(/\s+/g, " ");
console.log(clean); // "hello world"
