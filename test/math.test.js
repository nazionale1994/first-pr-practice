const test = require("node:test");
const assert = require("node:assert/strict");
const { add, subtract, multiply, divide } = require("../src/math");

test("add", () => {
  assert.equal(add(2, 3), 5);
});

test("subtract", () => {
  assert.equal(subtract(5, 3), 2);
});

test("multiply", () => {
  assert.equal(multiply(4, 3), 12);
});

test("divide", () => {
  assert.equal(divide(6, 3), 2);
});
