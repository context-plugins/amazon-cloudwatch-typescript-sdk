import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanaryDryRunConfigOutput = {
  /**
   * The DryRunId associated with an existing canary’s dry run. You can use this DryRunId to
   * retrieve information about the dry run.
   */
  dryRunId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryDryRunConfigOutputSchema: Schema<CanaryDryRunConfigOutput> =
  s.object<CanaryDryRunConfigOutput>(
    {
      dryRunId: s.optional(s.string()),
      _keysMap: {
        dryRunId: "DryRunId",
      },
    },
    { additionalProperties: s.json() },
  );
