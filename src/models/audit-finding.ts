import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditorResultSchema, type AuditorResult } from "./auditor-result.js";
import { dependencyGraphSchema, type DependencyGraph } from "./dependency-graph.js";
import { metricGraphSchema, type MetricGraph } from "./metric-graph.js";

export type AuditFinding = {
  /**
   * The key attributes that identify the service or entity this audit finding relates to. This is a
   * string-to-string map that includes fields like Type, Name, and Environment.
   */
  keyAttributes: Record<string, string>;
  /**
   * An array of auditor results that contain the specific findings, descriptions, and severity
   * levels identified by different auditing algorithms.
   */
  auditorResults?: AuditorResult[];
  /**
   * The name of the operation associated with this audit finding, if the finding is specific to a
   * particular service operation.
   */
  operation?: string;
  metricGraph?: MetricGraph;
  dependencyGraph?: DependencyGraph;
  /** The type of audit finding. */
  type?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditFindingSchema: Schema<AuditFinding> = s.object<AuditFinding>(
  {
    keyAttributes: s.record(s.string(), s.string()),
    auditorResults: s.optional(s.array(s.lazy(() => auditorResultSchema))),
    operation: s.optional(s.string()),
    metricGraph: s.optional(s.lazy(() => metricGraphSchema)),
    dependencyGraph: s.optional(s.lazy(() => dependencyGraphSchema)),
    type: s.optional(s.string()),
    _keysMap: {
      keyAttributes: "KeyAttributes",
      auditorResults: "AuditorResults",
      operation: "Operation",
      metricGraph: "MetricGraph",
      dependencyGraph: "DependencyGraph",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
