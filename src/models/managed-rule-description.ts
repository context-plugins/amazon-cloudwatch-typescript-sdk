import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { managedRuleStateSchema, type ManagedRuleState } from "./managed-rule-state.js";

export type ManagedRuleDescription = {
  /**
   * The template name for the managed rule. Used to enable managed rules using
   * PutManagedInsightRules.
   */
  templateName?: string;
  /** If a managed rule is enabled, this is the ARN for the related Amazon Web Services resource. */
  resourceArn?: string;
  ruleState?: ManagedRuleState;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedRuleDescriptionSchema: Schema<ManagedRuleDescription> = s.object<ManagedRuleDescription>(
  {
    templateName: s.optional(s.string()),
    resourceArn: s.optional(s.string()),
    ruleState: s.optional(s.lazy(() => managedRuleStateSchema)),
    _keysMap: {
      templateName: "TemplateName",
      resourceArn: "ResourceARN",
      ruleState: "RuleState",
    },
  },
  { additionalProperties: s.json() },
);
