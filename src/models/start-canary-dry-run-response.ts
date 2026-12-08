import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dryRunConfigOutputSchema, type DryRunConfigOutput } from "./dry-run-config-output.js";

export type StartCanaryDryRunResponse = {
  dryRunConfig?: DryRunConfigOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startCanaryDryRunResponseSchema: Schema<StartCanaryDryRunResponse> =
  s.object<StartCanaryDryRunResponse>(
    {
      dryRunConfig: s.optional(s.lazy(() => dryRunConfigOutputSchema)),
      _keysMap: {
        dryRunConfig: "DryRunConfig",
      },
    },
    { additionalProperties: s.json() },
  );
