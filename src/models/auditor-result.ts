import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severitySchema, type Severity } from "./severity.js";

export type AuditorResult = {
  /** The name of the auditor algorithm that generated this result. */
  auditor?: string;
  /**
   * A detailed description of the audit finding, explaining what was observed and potential
   * implications.
   */
  description?: string;
  /**
   * This is a string-to-string map. It contains additional data about the result of an automated
   * audit analysis.
   */
  data?: Record<string, string>;
  /**
   * The severity level of this audit finding, indicating the importance and potential impact of the
   * issue.
   */
  severity?: Severity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const auditorResultSchema: Schema<AuditorResult> = s.object<AuditorResult>(
  {
    auditor: s.optional(s.string()),
    description: s.optional(s.string()),
    data: s.optional(s.record(s.string(), s.string())),
    severity: s.optional(s.lazy(() => severitySchema)),
    _keysMap: {
      auditor: "Auditor",
      description: "Description",
      data: "Data",
      severity: "Severity",
    },
  },
  { additionalProperties: s.json() },
);
