import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

type AgentRecord = {
  id: string;
  autonomyLevel: "manual" | "assisted" | "supervised" | "autonomous";
  humanApprovalRequired: boolean;
  riskLevel: "low" | "medium" | "high" | "critical";
};

describe("agent autonomy and safety guardrails", () => {
  const agentsDir = path.join(process.cwd(), "content", "agents");

  it("enforces that high-risk or building agents require human approval and are not fully autonomous", () => {
    const phases = fs
      .readdirSync(agentsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    for (const phase of phases) {
      const filePath = path.join(agentsDir, phase, "en.json");
      if (!fs.existsSync(filePath)) continue;

      const agents: AgentRecord[] = JSON.parse(
        fs.readFileSync(filePath, "utf-8")
      );

      for (const agent of agents) {
        if (
          (agent.id.includes("campaign-builder") ||
            agent.id.includes("structure-planner") ||
            agent.id.includes("strategy-planner") ||
            agent.riskLevel === "critical") &&
          agent.id !== "change-executor"
        ) {
          expect(
            agent.autonomyLevel,
            `Agent "${agent.id}" in ${phase} requires supervision but is set to autonomous.`
          ).not.toBe("autonomous");

          expect(
            agent.humanApprovalRequired,
            `Agent "${agent.id}" in ${phase} must require human approval.`
          ).toBe(true);
        }
      }
    }
  });
});
