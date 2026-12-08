import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partialFailureSchema, type PartialFailure } from "./partial-failure.js";

export type DisableInsightRulesOutput = {
  /** An array listing the rules that could not be disabled. You cannot disable built-in rules. */
  failures?: PartialFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableInsightRulesOutputSchema: Schema<DisableInsightRulesOutput> =
  s.object<DisableInsightRulesOutput>(
    {
      failures: s.optional(s.array(s.lazy(() => partialFailureSchema))),
      _keysMap: {
        failures: "Failures",
      },
    },
    { additionalProperties: s.json() },
  );
