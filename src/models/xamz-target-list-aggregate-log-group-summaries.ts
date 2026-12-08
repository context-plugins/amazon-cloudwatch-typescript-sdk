import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAggregateLogGroupSummaries = {
  Logs20140328ListAggregateLogGroupSummaries: "Logs_20140328.ListAggregateLogGroupSummaries",
} as const;
export type XAmzTargetListAggregateLogGroupSummaries =
  | (typeof XAmzTargetListAggregateLogGroupSummaries)[keyof typeof XAmzTargetListAggregateLogGroupSummaries]
  | (string & {});

export const xAmzTargetListAggregateLogGroupSummariesSchema: EnumSchema<XAmzTargetListAggregateLogGroupSummaries> =
  s.enumOf<XAmzTargetListAggregateLogGroupSummaries>(XAmzTargetListAggregateLogGroupSummaries);
