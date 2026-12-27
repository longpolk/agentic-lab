import test from "node:test";
import assert from "node:assert/strict";
import { runAgentDryRun } from "../src/index.js";

test("runAgentDryRun returns a structured dry-run plan", () => {
  const plan = runAgentDryRun({
    id: "t-1",
    goal: "Add logging helper",
    targetFiles: ["src/logger.ts"]
  });

  assert.equal(plan.taskId, "t-1");
  assert.equal(plan.goal, "Add logging helper");
  assert.equal(plan.dryRun, true);
  assert.deepEqual(plan.targetFiles, ["src/logger.ts"]);
  assert.ok(plan.steps.length >= 3);
});

test("runAgentDryRun rejects an empty goal", () => {
  assert.throws(
    () => runAgentDryRun({ id: "t-2", goal: "   " }),
    /AgentTask\.goal cannot be empty\./
  );
});
