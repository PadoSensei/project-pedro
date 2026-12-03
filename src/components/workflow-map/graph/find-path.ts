import type { WorkflowGraph } from "../types";

export function findPath(
  graph: WorkflowGraph,
  startId: string,
  targetId: string,
  excludedIds: Set<string> = new Set()
): string[] | null {
  if (startId === targetId) return [startId];

  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);

  while (queue.length > 0) {
    const path = queue.shift()!;
    const currentId = path[path.length - 1];

    const relationships = graph.outgoing.get(currentId) ?? [];

    for (const relationship of relationships) {
      if (relationship.type === "external") continue;

      const nextId = relationship.to;

      if (!graph.stepById.has(nextId)) continue;
      if (excludedIds.has(nextId) && nextId !== targetId) continue;
      if (visited.has(nextId)) continue;

      const nextPath = [...path, nextId];

      if (nextId === targetId) {
        return nextPath;
      }

      visited.add(nextId);
      queue.push(nextPath);
    }
  }

  return null;
}
