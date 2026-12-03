import { z } from "zod";

// Shared primitives
export const localeSchema = z.enum(["en", "pt"]);
export const contentStatusSchema = z.enum(["draft", "published", "archived"]);
export const riskLevelSchema = z.enum(["low", "medium", "high", "critical"]);

const nonEmptyString = z.string().min(1);
const stringArray = z.array(nonEmptyString);

const kebabCase = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Must use lowercase kebab-case");

const timestamp = z.iso.datetime({ offset: true });

// Shared metadata
export const baseContentSchema = z.strictObject({
  id: nonEmptyString,
  locale: localeSchema,
  title: nonEmptyString,
  summary: nonEmptyString,
  status: contentStatusSchema,
  category: kebabCase,
  tags: z.array(kebabCase),
  createdAt: timestamp,
  updatedAt: timestamp,
});

// Documents
export const documentSchema = baseContentSchema
  .extend({
    slug: kebabCase,
    body: nonEmptyString,
    author: nonEmptyString.optional(),
    relatedIds: stringArray.optional(),
    readingTimeMinutes: z.number().int().positive().optional(),
    reviewedAt: timestamp.optional(),
    reviewedBy: nonEmptyString.optional(),
  })
  .strict();

// Agents
export const autonomyLevelSchema = z.enum([
  "manual",
  "assisted",
  "supervised",
  "autonomous",
]);

export const autonomyCodeSchema = z.enum(["A", "B", "C", "D"]);

export const agentSchema = baseContentSchema
  .extend({
    purpose: nonEmptyString,
    capabilities: stringArray,
    inputs: stringArray,
    outputs: stringArray,
    autonomyLevel: autonomyLevelSchema,
    riskLevel: riskLevelSchema,
    requiredPermissions: stringArray,
    prohibitedActions: stringArray,
    humanApprovalRequired: z.boolean(),
    limitations: stringArray.optional(),
    integrationRefs: stringArray.optional(),
    relatedIds: stringArray.optional(),
    autonomyCode: autonomyCodeSchema,
  })
  .strict();

// Operational rules
export const ruleEnforcementSchema = z.enum(["must", "should", "may"]);

export type AutonomyCode = z.infer<typeof autonomyCodeSchema>;

export const operationalRuleSchema = baseContentSchema
  .extend({
    scope: nonEmptyString,
    severity: riskLevelSchema,
    enforcement: ruleEnforcementSchema,
    rationale: nonEmptyString,
    appliesTo: stringArray.optional(),
    exceptions: stringArray.optional(),
    relatedIds: stringArray.optional(),
  })
  .strict();

// Workflows
export const workflowRelationshipTypeSchema = z.enum([
  "handoff",
  "dependency",
  "decision",
  "return",
  "timer",
  "external",
]);

export const workflowStepSchema = z.strictObject({
  id: nonEmptyString,
  sequence: z.number().int().positive(),
  title: nonEmptyString,
  description: nonEmptyString,
  owner: z.enum(["human", "agent", "system"]),
  agentIds: stringArray.optional(),
  inputs: stringArray,
  outputs: stringArray,
  requiresApproval: z.boolean(),
  humanAction: nonEmptyString.optional(),
  completionCriteria: stringArray.optional(),
  timers: stringArray.optional(),
});

export const workflowRelationshipSchema = z.strictObject({
  id: nonEmptyString,
  type: workflowRelationshipTypeSchema,
  from: nonEmptyString,
  to: nonEmptyString,
  label: z.string().min(1).optional(),
  condition: z.string().min(1).optional(),
});

export const workflowSchema = baseContentSchema
  .extend({
    trigger: nonEmptyString,
    prerequisites: stringArray,
    steps: z.array(workflowStepSchema).min(1),
    relationships: z.array(workflowRelationshipSchema).optional(),
    expectedOutputs: stringArray,
    riskLevel: riskLevelSchema,
    integrationRefs: stringArray.optional(),
    failureHandling: nonEmptyString.optional(),
    relatedIds: stringArray.optional(),
  })
  .strict()
  .superRefine((workflow, ctx) => {
    const stepIds = new Set<string>();
    const sequences = new Set<number>();
    const relationshipIds = new Set<string>();

    // Validate workflow steps
    workflow.steps.forEach((step, index) => {
      if (stepIds.has(step.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["steps", index, "id"],
          message: `Duplicate workflow step ID: ${step.id}`,
        });
      }

      stepIds.add(step.id);

      if (sequences.has(step.sequence)) {
        ctx.addIssue({
          code: "custom",
          path: ["steps", index, "sequence"],
          message: `Duplicate workflow step sequence: ${step.sequence}`,
        });
      }

      sequences.add(step.sequence);

      // Agent IDs must be unique within each step
      if (step.agentIds) {
        const agentIds = new Set<string>();

        step.agentIds.forEach((agentId, agentIndex) => {
          if (agentIds.has(agentId)) {
            ctx.addIssue({
              code: "custom",
              path: ["steps", index, "agentIds", agentIndex],
              message: `Duplicate agent ID "${agentId}" within workflow step.`,
            });
          }

          agentIds.add(agentId);
        });
      }
    });

    // Validate workflow relationships
    workflow.relationships?.forEach((relationship, index) => {
      if (relationshipIds.has(relationship.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["relationships", index, "id"],
          message: `Duplicate workflow relationship ID: ${relationship.id}`,
        });
      }

      relationshipIds.add(relationship.id);

      const fromExists = stepIds.has(relationship.from);
      const toExists = stepIds.has(relationship.to);

      if (relationship.type === "external") {
        // External relationships must connect to at least one workflow step.
        if (!fromExists && !toExists) {
          ctx.addIssue({
            code: "custom",
            path: ["relationships", index],
            message:
              "External relationships must reference at least one workflow step.",
          });
        }
      } else {
        // All other relationships must connect two existing workflow steps.
        if (!fromExists) {
          ctx.addIssue({
            code: "custom",
            path: ["relationships", index, "from"],
            message: `Relationship references unknown step "${relationship.from}".`,
          });
        }

        if (!toExists) {
          ctx.addIssue({
            code: "custom",
            path: ["relationships", index, "to"],
            message: `Relationship references unknown step "${relationship.to}".`,
          });
        }
      }
    });
  });

// Collection schemas
export const agentCollectionSchema = z.array(agentSchema);
export const ruleCollectionSchema = z.array(operationalRuleSchema);
export const workflowCollectionSchema = z.array(workflowSchema);

// Inferred TypeScript types
export type Locale = z.infer<typeof localeSchema>;
export type ContentStatus = z.infer<typeof contentStatusSchema>;
export type RiskLevel = z.infer<typeof riskLevelSchema>;
export type BaseContent = z.infer<typeof baseContentSchema>;
export type DocumentContent = z.infer<typeof documentSchema>;
export type AutonomyLevel = z.infer<typeof autonomyLevelSchema>;
export type AgentContent = z.infer<typeof agentSchema>;
export type RuleEnforcement = z.infer<typeof ruleEnforcementSchema>;
export type OperationalRule = z.infer<typeof operationalRuleSchema>;
export type WorkflowStep = z.infer<typeof workflowStepSchema>;
export type WorkflowRelationship = z.infer<typeof workflowRelationshipSchema>;
export type WorkflowContent = z.infer<typeof workflowSchema>;
