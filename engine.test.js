import test from "node:test";
import assert from "node:assert/strict";
import { tickets, decision, packet } from "./public/engine.js";
test("never send an incomplete handoff", () => {
  assert.throws(() => packet(tickets[0], [0, 1]));
});
test("duplicate facts cannot pass the gate", () => {
  assert.equal(decision(tickets[1], [2, 2, 2, 18]).ready, false);
});
test("billing requires finance", () => {
  assert.equal(packet(tickets[0], [0, 1, 2]).owner, "Finance review");
});
test("routing is an integration issue", () => {
  assert.equal(packet(tickets[1], [1, 0, 2]).owner, "L2 integrations");
});
test("self service can remain with L1", () => {
  assert.equal(packet(tickets[2], [0, 1]).owner, "L1 support");
});
test("no automatic side effects", () => {
  for (const t of tickets)
    assert.equal(packet(t, [0, 1, 2]).automaticWrite, false);
});
