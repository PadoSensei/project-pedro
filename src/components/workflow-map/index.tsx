"use client";

import { useMemo, useState } from "react";

import type { WorkflowMapProps } from "./types";
import { getWorkflowMapCopy } from "./translations";

import { analyzeWorkflow } from "./graph/analyze-workflows";
import { layoutWorkflow } from "./graph/layout-workflow";

import { WorkflowTrigger } from "./nodes/workflow-trigger";
import { WorkflowStepNode } from "./nodes/workflow-step-node";
import { WorkflowConnector } from "./nodes/workflow-connector";

import { BranchGroup } from "./branches/branch-group";
import { BranchConvergence } from "./branches/branch-convergence";

import { WorkflowLegend } from "./panels/workflow-legend";
import { RelationshipPanel } from "./panels/relationship-panel";
import { StepInspector } from "./panels/step-inspector";

export function WorkflowMap({
  lang,
  trigger,
  steps,
  relationships = [],
  agents,
}: WorkflowMapProps) {
  const copy = getWorkflowMapCopy(lang);

  const sortedSteps = useMemo(
    () => [...steps].sort((a, b) => a.sequence - b.sequence),
    [steps]
  );

  const [selectedStepId, setSelectedStepId] = useState(
    sortedSteps[0]?.id ?? ""
  );

  const graph = useMemo(
    () => analyzeWorkflow(sortedSteps, relationships),
    [sortedSteps, relationships]
  );

  const branchLayout = useMemo(() => layoutWorkflow(graph), [graph]);

  const selectedStep = sortedSteps.find((step) => step.id === selectedStepId);

  if (sortedSteps.length === 0) {
    return (
      <section className="space-y-4 rounded-xl border border-border p-5">
        <h2 className="text-lg font-semibold">{copy.title}</h2>
        <p className="text-sm text-muted-foreground">{copy.noSteps}</p>
      </section>
    );
  }

  const renderStep = (step: (typeof sortedSteps)[number]) => (
    <WorkflowStepNode
      key={step.id}
      step={step}
      copy={copy}
      selected={selectedStepId === step.id}
      onSelect={setSelectedStepId}
    />
  );

  const branchStepIds = branchLayout
    ? new Set([
        branchLayout.splitStep.id,
        branchLayout.joinStep.id,
        ...branchLayout.beforeSplit.map((step) => step.id),
        ...branchLayout.afterJoin.map((step) => step.id),
        ...branchLayout.lanes.flatMap((lane) =>
          lane.steps.map((step) => step.id)
        ),
      ])
    : new Set<string>();

  // Steps not included in the primary branch paths are shown separately.
  // This preserves parallel or auxiliary activities such as onboarding
  // and external tracking setup.
  const additionalSteps = branchLayout
    ? sortedSteps.filter((step) => !branchStepIds.has(step.id))
    : [];

  return (
    <section className="space-y-6">
      <header>
        <h2 className="text-lg font-semibold">{copy.title}</h2>
      </header>

      <WorkflowLegend copy={copy} />

      <div className="space-y-3">
        <WorkflowTrigger label={copy.trigger} trigger={trigger} />

        <WorkflowConnector />

        {branchLayout ? (
          <>
            {/* Steps before the first decision */}
            <div className="mx-auto w-full max-w-xl space-y-3">
              {branchLayout.beforeSplit.map(renderStep)}
            </div>

            <WorkflowConnector />

            {/* Decision that starts the branch */}
            <div className="mx-auto w-full max-w-xl">
              {renderStep(branchLayout.splitStep)}
            </div>

            <WorkflowConnector />

            {/* Decision paths */}
            <BranchGroup
              lanes={branchLayout.lanes}
              copy={copy}
              selectedStepId={selectedStepId}
              onSelectStep={setSelectedStepId}
            />

            <WorkflowConnector />

            {/* Shared convergence point */}
            <div className="mx-auto w-full max-w-xl">
              <BranchConvergence
                step={branchLayout.joinStep}
                copy={copy}
                selected={selectedStepId === branchLayout.joinStep.id}
                onSelectStep={setSelectedStepId}
              />
            </div>

            {/* Parallel or auxiliary steps not in the main branch paths */}
            {additionalSteps.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-sm font-semibold">{copy.parallel}</h3>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {additionalSteps.map(renderStep)}
                </div>
              </section>
            )}

            <WorkflowConnector />

            {/* Steps after the convergence point */}
            <div className="mx-auto w-full max-w-xl space-y-3">
              {branchLayout.afterJoin.map((step, index) => (
                <div key={step.id}>
                  {index > 0 && <WorkflowConnector />}
                  {renderStep(step)}
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Fallback when no multi-path decision is detected */
          <div className="mx-auto w-full max-w-xl space-y-3">
            {sortedSteps.map((step, index) => (
              <div key={step.id}>
                {index > 0 && <WorkflowConnector />}
                {renderStep(step)}
              </div>
            ))}
          </div>
        )}
      </div>

      <StepInspector
        lang={lang}
        step={selectedStep}
        agents={agents}
        copy={copy}
      />

      <section className="space-y-3">
        <h3 className="text-base font-semibold">{copy.relationships}</h3>

        <RelationshipPanel
          relationships={relationships}
          steps={sortedSteps}
          copy={copy}
        />
      </section>
    </section>
  );
}
