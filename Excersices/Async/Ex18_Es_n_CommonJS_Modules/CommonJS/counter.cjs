// counter.cjs
let count = 0;

function increment() {
  count++;
  module.exports.count = count;
}

module.exports = { count, increment };

