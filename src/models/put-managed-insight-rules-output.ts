import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { partialFailureSchema, type PartialFailure } from "./partial-failure.js";

export type PutManagedInsightRulesOutput = {
  /** An array that lists the rules that could not be enabled. */
  failures?: PartialFailure[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putManagedInsightRulesOutputSchema: Schema<PutManagedInsightRulesOutput> =
  s.object<PutManagedInsightRulesOutput>(
    {
      failures: s.optional(s.array(s.lazy(() => partialFailureSchema))),
      _keysMap: {
        failures: "Failures",
      },
    },
    { additionalProperties: s.json() },
  );
