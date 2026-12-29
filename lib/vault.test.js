import test from "node:test";
import assert from "node:assert/strict";
import { filterVaultItems } from "./vault.js";

const items = [
  { id: "1", title: "GitHub", username: "dev@example.com", domain: "github.com", category: "logins" },
  { id: "2", title: "Home Wi-Fi", username: "Family", domain: "router.local", category: "wifi" },
  { id: "3", title: "Work email", username: "hello@momken.com", domain: "mail.momken.com", category: "logins" },
];

test("returns all items for the all category and empty query", () => {
  assert.deepEqual(filterVaultItems(items, "all", ""), items);
});

test("filters by category", () => {
  assert.deepEqual(filterVaultItems(items, "wifi", ""), [items[1]]);
});

test("searches title, username, and domain case-insensitively", () => {
  assert.deepEqual(filterVaultItems(items, "all", "MOMKEN"), [items[2]]);
  assert.deepEqual(filterVaultItems(items, "all", "FAMILY"), [items[1]]);
  assert.deepEqual(filterVaultItems(items, "all", "github.com"), [items[0]]);
});

test("combines category and search filters", () => {
  assert.deepEqual(filterVaultItems(items, "logins", "work"), [items[2]]);
  assert.deepEqual(filterVaultItems(items, "wifi", "github"), []);
});
