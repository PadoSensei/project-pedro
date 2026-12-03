import type {
  AgentContent,
  Locale,
  WorkflowRelationship,
  WorkflowStep,
} from "../../../lib/content/schemas";

export type WorkflowMapProps = {
  lang: Locale;
  trigger: string;
  steps: WorkflowStep[];
  relationships?: WorkflowRelationship[];
  agents: AgentContent[];
};

export type StepOwner = WorkflowStep["owner"];

export type StepStyle = {
  label: string;
  className: string;
  dotClassName: string;
};

export type RelationshipStyle = {
  label: string;
  className: string;
};

export type WorkflowMapCopy = {
  title: string;
  trigger: string;
  steps: string;
  parallel: string;
  converges: string;
  externalConnections: string;
  noSteps: string;
  noAgents: string;
  legend: string;
  human: string;
  agent: string;
  system: string;
  decision: string;
  selectedStep: string;
  owner: string;
  description: string;
  inputs: string;
  outputs: string;
  completionCriteria: string;
  humanAction: string;
  assignedAgents: string;
  relationships: string;
  noRelationships: string;
  requiresApproval: string;
  yes: string;
  no: string;
  externalEndpoint: string;
  dependency: string;
  handoff: string;
  decisionRelationship: string;
  return: string;
  timer: string;
  external: string;
  risk: string;
  sequence: string;
};

export type WorkflowGraph = {
  steps: WorkflowStep[];
  relationships: WorkflowRelationship[];
  stepById: Map<string, WorkflowStep>;
  outgoing: Map<string, WorkflowRelationship[]>;
  incoming: Map<string, WorkflowRelationship[]>;
  externalRelationships: WorkflowRelationship[];
};

export type BranchLane = {
  id: string;
  label: string;
  steps: WorkflowStep[];
};

export type BranchLayout = {
  splitStep: WorkflowStep;
  joinStep: WorkflowStep;
  lanes: BranchLane[];
  beforeSplit: WorkflowStep[];
  afterJoin: WorkflowStep[];
};
