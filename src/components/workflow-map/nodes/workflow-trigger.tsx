type WorkflowTriggerProps = {
  label: string;
  trigger: string;
};

export function WorkflowTrigger({ label, trigger }: WorkflowTriggerProps) {
  return (
    <div className="mx-auto w-full max-w-xl rounded-xl border border-cyan-300 bg-cyan-50 p-4 text-cyan-950 dark:border-cyan-800 dark:bg-cyan-950/40 dark:text-cyan-100">
      <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide">
        <span className="h-2 w-2 rounded-full bg-cyan-500" />
        {label}
      </div>
      <p className="text-sm font-medium">{trigger}</p>
    </div>
  );
}
