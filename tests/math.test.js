const { add } = require('../src/math');

test('BasicAddition', () => {
  expect(add(2, 3)).toBe(5);
});
