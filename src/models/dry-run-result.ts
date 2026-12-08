import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logGroupImpactSchema, type LogGroupImpact } from "./log-group-impact.js";

export type DryRunResult = {
  /**
   * The number of log groups in the scope of the policy that were analyzed. This value is the sum
   * of increasedRetentionLogGroupCount, decreasedRetentionLogGroupCount, and
   * unchangedRetentionLogGroupCount, and does not include log groups that could not be analyzed.
   */
  totalMatchedLogGroups?: number;
  /** The number of log groups whose effective retention period would become longer. */
  increasedRetentionLogGroupCount?: number;
  /** The number of log groups whose effective retention period would become shorter. */
  decreasedRetentionLogGroupCount?: number;
  /** The number of log groups whose effective retention period would not change. */
  unchangedRetentionLogGroupCount?: number;
  /**
   * The number of log groups in the scope of the policy that could not be analyzed. These log
   * groups are not included in totalMatchedLogGroups.
   */
  failedAnalysisCount?: number;
  /**
   * Up to 20 log groups in the scope of the policy, sorted by stored bytes in descending order.
   * This list can include log groups whose effective retention period would not change.
   */
  topLogGroupsImpacted?: LogGroupImpact[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dryRunResultSchema: Schema<DryRunResult> = s.object<DryRunResult>(
  {
    totalMatchedLogGroups: s.optional(s.int()),
    increasedRetentionLogGroupCount: s.optional(s.int()),
    decreasedRetentionLogGroupCount: s.optional(s.int()),
    unchangedRetentionLogGroupCount: s.optional(s.int()),
    failedAnalysisCount: s.optional(s.int()),
    topLogGroupsImpacted: s.optional(s.array(s.lazy(() => logGroupImpactSchema))),
  },
  { additionalProperties: s.json() },
);
