import type { WorkflowMapCopy } from "../types";

type WorkflowLegendProps = {
  copy: WorkflowMapCopy;
};

const legendItems = [
  { key: "human", color: "bg-blue-500" },
  { key: "agent", color: "bg-emerald-500" },
  { key: "system", color: "bg-slate-500" },
  { key: "decision", color: "bg-amber-500" },
] as const;

export function WorkflowLegend({ copy }: WorkflowLegendProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg border border-border p-3">
      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {copy.legend}
      </span>

      {legendItems.map((item) => (
        <div key={item.key} className="flex items-center gap-2 text-xs">
          <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
          <span>{copy[item.key]}</span>
        </div>
      ))}
    </div>
  );
}
