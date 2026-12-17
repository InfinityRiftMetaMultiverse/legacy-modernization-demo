const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "R-801": ["done", "Moved to 100% of traffic"],
  "R-802": ["done", "Undone, old version kept"],
  "R-803": ["stop", "Move not started"],
  "R-804": ["review", "Ready, waiting for the owner"],
  "R-805": ["done", "Restarted by its health check"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 5 changes R-802", () => {
  const row = run(5).find((r) => r.id === "R-802");
  assert.deepEqual([row.result, row.out], ["done", "Moved to 100% of traffic"]);
});
