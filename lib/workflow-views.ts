export type WorkflowView = {
  id: string;
  title: string;
  summary: string;
  sourceWorkflowId: string;
  stepIds: string[];
};

export const workflowViews: WorkflowView[] = [
  {
    id: "google-campaign-setup",
    title: "Google Campaign Setup",
    summary: "Focused view of the Google campaign setup path.",
    sourceWorkflowId: "pedro-client-lifecycle",
    stepIds: [
      "step-03-which-channel",
      "step-05-keywords",
      "step-06-google-structure",
      "step-11-client-approval",
    ],
  },
  {
    id: "meta-campaign-setup",
    title: "Meta Campaign Setup",
    summary: "Focused view of the Meta campaign setup path.",
    sourceWorkflowId: "pedro-client-lifecycle",
    stepIds: [
      "step-03-which-channel",
      "step-07-meta-budget-c1-c4",
      "step-08-meta-structure",
      "step-09-request-creatives",
      "step-11-client-approval",
    ],
  },
  {
    id: "tracking-validation",
    title: "Tracking & Conversion Validation",
    summary: "Focused view of tracking setup through conversion validation.",
    sourceWorkflowId: "pedro-client-lifecycle",
    stepIds: [
      "step-04-onboarding-roas",
      "step-10-configure-tags",
      "step-11-client-approval",
      "step-12-assembly",
      "step-13-activate-notify",
      "step-14-conversions-validation",
    ],
  },
  {
    id: "campaign-launch",
    title: "Campaign Launch",
    summary: "Focused view of approval, assembly, activation, and validation.",
    sourceWorkflowId: "pedro-client-lifecycle",
    stepIds: [
      "step-11-client-approval",
      "step-12-assembly",
      "step-13-activate-notify",
      "step-14-conversions-validation",
    ],
  },
  {
    id: "performance-optimization",
    title: "Performance Optimization Cycle",
    summary:
      "Focused view of analysis, review, optimization, and the recurring cycle.",
    sourceWorkflowId: "pedro-client-lifecycle",
    stepIds: [
      "step-15-analysis",
      "step-16-client-meeting",
      "step-17-within-roas-target",
      "step-18-optimize-wait",
    ],
  },
];

export function getWorkflowViews(sourceWorkflowId: string) {
  return workflowViews.filter(
    (view) => view.sourceWorkflowId === sourceWorkflowId
  );
}

export function getWorkflowView(sourceWorkflowId: string, viewId: string) {
  return workflowViews.find(
    (view) => view.sourceWorkflowId === sourceWorkflowId && view.id === viewId
  );
}
