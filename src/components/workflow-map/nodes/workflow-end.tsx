type WorkflowEndProps = {
  label: string;
};

export function WorkflowEnd({ label }: WorkflowEndProps) {
  return (
    <div className="mx-auto w-full max-w-xl rounded-xl border border-slate-300 bg-slate-100 px-4 py-3 text-center text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
      {label}
    </div>
  );
}
