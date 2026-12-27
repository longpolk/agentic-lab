export interface AgentTask {
  id: string;
  goal: string;
  targetFiles?: string[];
}

export interface AgentPlan {
  taskId: string;
  goal: string;
  dryRun: true;
  steps: string[];
  targetFiles: string[];
}

export function runAgentDryRun(task: AgentTask): AgentPlan {
  const goal = task.goal.trim();
  if (!goal) {
    throw new Error("AgentTask.goal cannot be empty.");
  }

  const targetFiles = task.targetFiles ?? [];
  const steps = [
    `Inspect workspace context for: ${goal}`,
    targetFiles.length > 0
      ? `Scope planned edits to: ${targetFiles.join(", ")}`
      : "Identify minimal set of files to modify",
    "Propose typed changes and verification commands (dry-run; no files modified)"
  ];

  return {
    taskId: task.id,
    goal,
    dryRun: true,
    steps,
    targetFiles
  };
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, "/")}`) {
  const sample = runAgentDryRun({
    id: "task-001",
    goal: "Verify agentic-lab dry-run pipeline",
    targetFiles: ["src/index.ts"]
  });
  console.log(JSON.stringify(sample, null, 2));
}
