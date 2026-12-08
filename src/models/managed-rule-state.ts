import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedRuleState = {
  /**
   * The name of the Contributor Insights rule that contains data for the specified Amazon Web
   * Services resource.
   */
  ruleName: string;
  /** Indicates whether the rule is enabled or disabled. */
  state: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedRuleStateSchema: Schema<ManagedRuleState> = s.object<ManagedRuleState>(
  {
    ruleName: s.string(),
    state: s.string(),
    _keysMap: {
      ruleName: "RuleName",
      state: "State",
    },
  },
  { additionalProperties: s.json() },
);
