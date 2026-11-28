const { greet } = require('../src/hello');

test('Greeting', () => {
  expect(greet()).toBe('Hello, World!');
});
