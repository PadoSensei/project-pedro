import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

type AgentRecord = {
  id: string;
};

describe("bilingual content parity (EN vs PT)", () => {
  const agentsDir = path.join(process.cwd(), "content", "agents");

  it("ensures every agent in English has a matching Portuguese counterpart", () => {
    const phases = fs
      .readdirSync(agentsDir, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);

    for (const phase of phases) {
      const enPath = path.join(agentsDir, phase, "en.json");
      const ptPath = path.join(agentsDir, phase, "pt.json");

      if (!fs.existsSync(enPath) || !fs.existsSync(ptPath)) continue;

      const enAgents: AgentRecord[] = JSON.parse(
        fs.readFileSync(enPath, "utf-8")
      );
      const ptAgents: AgentRecord[] = JSON.parse(
        fs.readFileSync(ptPath, "utf-8")
      );

      const enIds = new Set(enAgents.map((a) => a.id));
      const ptIds = new Set(ptAgents.map((a) => a.id));

      for (const id of enIds) {
        expect(
          ptIds.has(id),
          `Agent ID "${id}" in phase "${phase}" exists in English (en.json) but is missing in Portuguese (pt.json).`
        ).toBe(true);
      }

      for (const id of ptIds) {
        expect(
          enIds.has(id),
          `Agent ID "${id}" in phase "${phase}" exists in Portuguese (pt.json) but is missing in English (en.json).`
        ).toBe(true);
      }
    }
  });
});
