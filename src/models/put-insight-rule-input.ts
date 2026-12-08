import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutInsightRuleInput = {
  /** A unique name for the rule. */
  ruleName: string;
  /** The state of the rule. Valid values are ENABLED and DISABLED. */
  ruleState?: string;
  /**
   * The definition of the rule, as a JSON object. For details on the valid syntax, see Contributor
   * Insights Rule Syntax.
   */
  ruleDefinition: string;
  /**
   * A list of key-value pairs to associate with the Contributor Insights rule. You can associate as
   * many as 50 tags with a rule. Tags can help you organize and categorize your resources. You can
   * also use them to scope user permissions, by granting a user permission to access or change only
   * the resources that have certain tag values. To be able to associate tags with a rule, you must
   * have the cloudwatch:TagResource permission in addition to the cloudwatch:PutInsightRule
   * permission. If you are using this operation to update an existing Contributor Insights rule,
   * any tags you specify in this paramete
   */
  tags?: Tag[];
  /**
   * Specify true to have this rule evaluate log events after they have been transformed by Log
   * transformation. If you specify true, then the log events in log groups that have transformers
   * will be evaluated by Contributor Insights after being transformed. Log groups that don't have
   * transformers will still have their original log events evaluated by Contributor Insights. The
   * default is false If a log group has a transformer, and transformation fails for some log
   * events, those log events won't be evaluated by Contributor Insights. For information about
   * investigating log transformation failures, see
   */
  applyOnTransformedLogs?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putInsightRuleInputSchema: Schema<PutInsightRuleInput> = s.object<PutInsightRuleInput>(
  {
    ruleName: s.string(),
    ruleState: s.optional(s.string()),
    ruleDefinition: s.string(),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    applyOnTransformedLogs: s.optional(s.boolean()),
    _keysMap: {
      ruleName: "RuleName",
      ruleState: "RuleState",
      ruleDefinition: "RuleDefinition",
      tags: "Tags",
      applyOnTransformedLogs: "ApplyOnTransformedLogs",
    },
  },
  { additionalProperties: s.json() },
);
