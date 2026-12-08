import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLogGroupsForQuery = {
  Logs20140328ListLogGroupsForQuery: "Logs_20140328.ListLogGroupsForQuery",
} as const;
export type XAmzTargetListLogGroupsForQuery =
  | (typeof XAmzTargetListLogGroupsForQuery)[keyof typeof XAmzTargetListLogGroupsForQuery]
  | (string & {});

export const xAmzTargetListLogGroupsForQuerySchema: EnumSchema<XAmzTargetListLogGroupsForQuery> =
  s.enumOf<XAmzTargetListLogGroupsForQuery>(XAmzTargetListLogGroupsForQuery);
