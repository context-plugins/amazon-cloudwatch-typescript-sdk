import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DryRunConfigOutput = {
  /**
   * The DryRunId associated with an existing canary’s dry run. You can use this DryRunId to
   * retrieve information about the dry run.
   */
  dryRunId?: string;
  /** Returns the last execution status for a canary's dry run. */
  lastDryRunExecutionStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dryRunConfigOutputSchema: Schema<DryRunConfigOutput> = s.object<DryRunConfigOutput>(
  {
    dryRunId: s.optional(s.string()),
    lastDryRunExecutionStatus: s.optional(s.string()),
    _keysMap: {
      dryRunId: "DryRunId",
      lastDryRunExecutionStatus: "LastDryRunExecutionStatus",
    },
  },
  { additionalProperties: s.json() },
);
