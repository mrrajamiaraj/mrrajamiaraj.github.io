import assert from "node:assert/strict";
import { test } from "node:test";
import { countFaults, RULE_NAMES, simulate } from "../paging.js";

const faults = (rule, requests, size) => countFaults(simulate(rule, requests, size));

test("matches the counts published for PageFlow", () => {
  assert.deepEqual(RULE_NAMES.map((rule) => faults(rule)), [10, 9, 7]);
});

test("FIFO shows Belady's anomaly on the textbook string", () => {
  const textbook = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
  assert.equal(faults("FIFO", textbook, 3), 9);
  assert.equal(faults("FIFO", textbook, 4), 10);
});

test("Optimal is never beaten, and the requested page is always loaded", () => {
  let seed = 323;
  const next = (n) => (seed = (seed * 48271) % 2147483647) % n;
  for (let round = 0; round < 300; round++) {
    const requests = Array.from({ length: 1 + next(30) }, () => next(7));
    const best = faults("Optimal", requests, 3);
    for (const rule of RULE_NAMES) {
      assert.ok(best <= faults(rule, requests, 3), `${rule} on ${requests}`);
      for (const step of simulate(rule, requests, 3)) assert.equal(step.frames[step.slot], step.page);
    }
  }
});
