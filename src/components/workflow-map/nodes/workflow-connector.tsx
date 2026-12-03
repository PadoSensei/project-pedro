type WorkflowConnectorProps = {
  label?: string;
};

export function WorkflowConnector({ label }: WorkflowConnectorProps) {
  return (
    <div className="flex min-h-10 flex-col items-center justify-center text-muted-foreground">
      <div className="h-5 w-px bg-border" />
      <span aria-hidden="true" className="text-lg leading-none">
        ↓
      </span>
      {label && <span className="mt-1 text-center text-xs">{label}</span>}
    </div>
  );
}
