import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InsightRule = {
  /** The name of the rule. */
  name: string;
  /** Indicates whether the rule is enabled or disabled. */
  state: string;
  /**
   * For rules that you create, this is always {"Name": "CloudWatchLogRule", "Version": 1}. For
   * managed rules, this is {"Name": "ServiceLogRule", "Version": 1}
   */
  schema: string;
  /**
   * The definition of the rule, as a JSON object. The definition contains the keywords used to
   * define contributors, the value to aggregate on if this rule returns a sum instead of a count,
   * and the filters. For details on the valid syntax, see Contributor Insights Rule Syntax.
   */
  definition: string;
  /** An optional built-in rule that Amazon Web Services manages. */
  managedRule?: boolean;
  /**
   * Displays whether the rule is evaluated on the transformed versions of logs, for log groups that
   * have Log transformation enabled. If this is false, log events are evaluated before they are
   * transformed.
   */
  applyOnTransformedLogs?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightRuleSchema: Schema<InsightRule> = s.object<InsightRule>(
  {
    name: s.string(),
    state: s.string(),
    schema: s.string(),
    definition: s.string(),
    managedRule: s.optional(s.boolean()),
    applyOnTransformedLogs: s.optional(s.boolean()),
    _keysMap: {
      name: "Name",
      state: "State",
      schema: "Schema",
      definition: "Definition",
      managedRule: "ManagedRule",
      applyOnTransformedLogs: "ApplyOnTransformedLogs",
    },
  },
  { additionalProperties: s.json() },
);
