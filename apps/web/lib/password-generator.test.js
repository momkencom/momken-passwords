import test from "node:test";
import assert from "node:assert/strict";
import { generatePassword } from "./password-generator.js";

function byteSequence(values) {
  let index = 0;
  return () => values[index++ % values.length];
}

test("generates the requested length using only enabled character groups", () => {
  const password = generatePassword(
    { length: 12, lowercase: true, uppercase: false, numbers: false, symbols: false },
    byteSequence([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]),
  );
  assert.equal(password.length, 12);
  assert.match(password, /^[a-z]+$/);
});

test("includes at least one character from every enabled group", () => {
  const password = generatePassword(
    { length: 16, lowercase: true, uppercase: true, numbers: true, symbols: true },
    byteSequence([0, 7, 19, 28, 40, 55, 71, 89, 101, 120, 130, 145, 170, 190, 210, 230]),
  );
  assert.match(password, /[a-z]/);
  assert.match(password, /[A-Z]/);
  assert.match(password, /[0-9]/);
  assert.match(password, /[^a-zA-Z0-9]/);
});

test("rejects invalid lengths and an empty character set", () => {
  assert.throws(() => generatePassword({ length: 7 }), RangeError);
  assert.throws(() => generatePassword({ length: 12, lowercase: false, uppercase: false, numbers: false, symbols: false }), RangeError);
});

test("uses rejection sampling instead of modulo bias", () => {
  const password = generatePassword(
    { length: 8, lowercase: true, uppercase: false, numbers: false, symbols: false },
    byteSequence([255, 2]),
  );
  assert.equal(password, "cccccccc");
});
