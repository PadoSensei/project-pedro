import fs from "node:fs";
import path from "node:path";
import { z } from "zod";

import {
  agentCollectionSchema,
  documentSchema,
  localeSchema,
  ruleCollectionSchema,
  workflowCollectionSchema,
  type AgentContent,
  type DocumentContent,
  type Locale,
  type OperationalRule,
  type WorkflowContent,
} from "./content/schemas";

import { ContentValidationError } from "./content/errors";

const KEBAB_CASE_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export type AgentGroup = {
  phase: string;
  agents: AgentContent[];
};

function validateLocale(locale: string): asserts locale is Locale {
  if (!localeSchema.safeParse(locale).success) {
    throw new ContentValidationError(
      "content",
      `Unsupported locale "${locale}". Expected "en" or "pt".`
    );
  }
}

function parseContent<T>(
  filePath: string,
  contents: string,
  schema: z.ZodType<T>
): T {
  let data: unknown;

  try {
    data = JSON.parse(contents);
  } catch {
    throw new ContentValidationError(filePath, "Invalid JSON syntax.");
  }

  const result = schema.safeParse(data);

  if (!result.success) {
    const details = result.error.issues
      .map((issue) => {
        const field = issue.path.length ? issue.path.join(".") : "(root)";

        return `${field}: ${issue.message}`;
      })
      .join("; ");

    throw new ContentValidationError(filePath, details);
  }

  return result.data;
}

function readFile(filePath: string): string {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch {
    throw new ContentValidationError(filePath, "Unable to read content file.");
  }
}

export function createContentReader(
  contentDirectory = path.join(process.cwd(), "content")
) {
  /**
   * Reads and validates a collection of content records.
   *
   * Missing collection files return an empty array.
   * Locale mismatches and duplicate IDs throw validation errors.
   */
  function readCollection<T extends { id: string; locale: Locale }>(
    filePath: string,
    schema: z.ZodType<T[]>,
    expectedLocale: Locale
  ): T[] {
    if (!fs.existsSync(filePath)) {
      return [];
    }

    const contents = readFile(filePath);
    const records = parseContent(filePath, contents, schema);
    const ids = new Set<string>();

    for (const record of records) {
      if (record.locale !== expectedLocale) {
        throw new ContentValidationError(
          filePath,
          `Record "${record.id}" has locale "${record.locale}", expected "${expectedLocale}".`
        );
      }

      if (ids.has(record.id)) {
        throw new ContentValidationError(
          filePath,
          `Duplicate content ID "${record.id}".`
        );
      }

      ids.add(record.id);
    }

    return records;
  }

  /**
   * Returns the available documentation slugs for a locale.
   */
  function getDocSlugs(locale: Locale): string[] {
    validateLocale(locale);

    const docsDirectory = path.join(contentDirectory, "docs", locale);

    if (!fs.existsSync(docsDirectory)) {
      return [];
    }

    return fs
      .readdirSync(docsDirectory, { withFileTypes: true })
      .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
      .map((entry) => entry.name.slice(0, -5))
      .sort();
  }

  /**
   * Returns one documentation record by slug.
   */
  function getDocBySlug(locale: Locale, slug: string): DocumentContent | null {
    validateLocale(locale);

    if (!KEBAB_CASE_REGEX.test(slug)) {
      throw new ContentValidationError(
        "content/docs",
        `Invalid document slug "${slug}". Expected lowercase kebab-case.`
      );
    }

    const filePath = path.join(
      contentDirectory,
      "docs",
      locale,
      `${slug}.json`
    );

    if (!fs.existsSync(filePath)) {
      return null;
    }

    const contents = readFile(filePath);
    const document = parseContent(filePath, contents, documentSchema);

    if (document.locale !== locale) {
      throw new ContentValidationError(
        filePath,
        `Expected locale "${locale}", received "${document.locale}".`
      );
    }

    if (document.slug !== slug) {
      throw new ContentValidationError(
        filePath,
        `Expected slug "${slug}", received "${document.slug}".`
      );
    }

    return document;
  }

  /**
   * Returns agents grouped by their lifecycle phase.
   *
   * Expected structure:
   * content/agents/<phase>/<locale>.json
   *
   * Each phase directory must contain the requested locale file.
   * Agent IDs must be unique across all phase directories.
   */
  function getAgentGroups(locale: Locale): AgentGroup[] {
    validateLocale(locale);

    const agentsDirectory = path.join(contentDirectory, "agents");

    if (!fs.existsSync(agentsDirectory)) {
      return [];
    }

    const phaseDirectories = fs
      .readdirSync(agentsDirectory, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    const seenIds = new Set<string>();

    return phaseDirectories.map((phase) => {
      const filePath = path.join(agentsDirectory, phase, `${locale}.json`);

      if (!fs.existsSync(filePath)) {
        throw new ContentValidationError(
          filePath,
          `Missing ${locale}.json for agent phase "${phase}".`
        );
      }

      const agents = readCollection(filePath, agentCollectionSchema, locale);

      for (const agent of agents) {
        if (seenIds.has(agent.id)) {
          throw new ContentValidationError(
            filePath,
            `Duplicate agent ID "${agent.id}" across phase directories.`
          );
        }

        seenIds.add(agent.id);
      }

      return {
        phase,
        agents,
      };
    });
  }

  /**
   * Returns every agent as a flat collection.
   */
  function getAllAgents(locale: Locale): AgentContent[] {
    return getAgentGroups(locale).flatMap((group) => group.agents);
  }

  /**
   * Returns all operational rules for a locale.
   */
  function getRules(locale: Locale): OperationalRule[] {
    validateLocale(locale);

    const filePath = path.join(contentDirectory, "rules", `${locale}.json`);

    return readCollection(filePath, ruleCollectionSchema, locale);
  }

  /**
   * Returns all workflows for a locale.
   */
  function getAllWorkflows(locale: Locale): WorkflowContent[] {
    validateLocale(locale);

    const filePath = path.join(contentDirectory, "workflows", `${locale}.json`);

    return readCollection(filePath, workflowCollectionSchema, locale);
  }

  return {
    getDocSlugs,
    getDocBySlug,
    getAgentGroups,
    getAllAgents,
    getRules,
    getAllWorkflows,
  };
}

// Default content reader
const defaultReader = createContentReader();

// Public content reader functions

export function getDocSlugs(locale: Locale): string[] {
  return defaultReader.getDocSlugs(locale);
}

export function getDocBySlug(
  locale: Locale,
  slug: string
): DocumentContent | null {
  return defaultReader.getDocBySlug(locale, slug);
}

export function getAgentGroups(locale: Locale): AgentGroup[] {
  return defaultReader.getAgentGroups(locale);
}

export function getAllAgents(locale: Locale): AgentContent[] {
  return defaultReader.getAllAgents(locale);
}

export function getRules(locale: Locale): OperationalRule[] {
  return defaultReader.getRules(locale);
}

export function getAllWorkflows(locale: Locale): WorkflowContent[] {
  return defaultReader.getAllWorkflows(locale);
}
