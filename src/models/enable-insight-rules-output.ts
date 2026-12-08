import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partialFailureSchema, type PartialFailure } from "./partial-failure.js";

export type EnableInsightRulesOutput = {
  /**
   * An array listing the rules that could not be enabled. You cannot disable or enable built-in
   * rules.
   */
  failures?: PartialFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableInsightRulesOutputSchema: Schema<EnableInsightRulesOutput> =
  s.object<EnableInsightRulesOutput>(
    {
      failures: s.optional(s.array(s.lazy(() => partialFailureSchema))),
      _keysMap: {
        failures: "Failures",
      },
    },
    { additionalProperties: s.json() },
  );
