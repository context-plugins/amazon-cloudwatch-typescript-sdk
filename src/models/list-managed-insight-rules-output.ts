import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedRuleDescriptionSchema, type ManagedRuleDescription } from "./managed-rule-description.js";

export type ListManagedInsightRulesOutput = {
  /** The managed rules that are available for the specified Amazon Web Services resource. */
  managedRules?: ManagedRuleDescription[];
  /**
   * Include this value to get the next set of rules if the value was returned by the previous
   * operation.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listManagedInsightRulesOutputSchema: Schema<ListManagedInsightRulesOutput> =
  s.object<ListManagedInsightRulesOutput>(
    {
      managedRules: s.optional(s.array(s.lazy(() => managedRuleDescriptionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        managedRules: "ManagedRules",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
