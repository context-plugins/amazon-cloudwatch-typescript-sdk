import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { auditFindingSchema, type AuditFinding } from "./audit-finding.js";

export type ListAuditFindingsOutput = {
  /**
   * The start of the time period that the returned audit findings apply to. When used in a raw HTTP
   * Query API, it is formatted as epoch time in seconds. For example, 1698778057
   */
  startTime?: string;
  /**
   * The end of the time period that the returned audit findings apply to. When used in a raw HTTP
   * Query API, it is formatted as epoch time in seconds. For example, 1698778057
   */
  endTime?: string;
  /**
   * An array of structures, where each structure contains information about one audit finding,
   * including the auditor results, severity, and associated metric and dependency graphs.
   */
  auditFindings: AuditFinding[];
  /** Include this value in your next use of this API to get the next set of audit findings. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAuditFindingsOutputSchema: Schema<ListAuditFindingsOutput> =
  s.object<ListAuditFindingsOutput>(
    {
      startTime: s.optional(s.string()),
      endTime: s.optional(s.string()),
      auditFindings: s.array(s.lazy(() => auditFindingSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        startTime: "StartTime",
        endTime: "EndTime",
        auditFindings: "AuditFindings",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
