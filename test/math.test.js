const test = require("node:test");
const assert = require("node:assert/strict");
const { add, subtract, divide } = require("../src/math");

test("add", () => {
  assert.equal(add(2, 3), 5);
});

test("subtract", () => {
  assert.equal(subtract(5, 3), 2);
});

test("divide", () => {
  assert.equal(divide(6, 3), 2);
});
