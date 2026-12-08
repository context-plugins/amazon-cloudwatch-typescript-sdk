import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableInsightRulesInput = {
  /**
   * An array of the rule names to enable. If you need to find out the names of your rules, use
   * DescribeInsightRules.
   */
  ruleNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableInsightRulesInputSchema: Schema<EnableInsightRulesInput> =
  s.object<EnableInsightRulesInput>(
    {
      ruleNames: s.array(s.string()),
      _keysMap: {
        ruleNames: "RuleNames",
      },
    },
    { additionalProperties: s.json() },
  );
