const { add } = require('./math');

function greet() {
  return 'Hello, World!';
}

if (require.main === module) {
  console.log(greet());
  console.log(`2 + 3 = ${add(2, 3)}`);
}

module.exports = { greet };
