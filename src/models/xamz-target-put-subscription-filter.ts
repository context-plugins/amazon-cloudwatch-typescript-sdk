import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutSubscriptionFilter = {
  Logs20140328PutSubscriptionFilter: "Logs_20140328.PutSubscriptionFilter",
} as const;
export type XAmzTargetPutSubscriptionFilter =
  | (typeof XAmzTargetPutSubscriptionFilter)[keyof typeof XAmzTargetPutSubscriptionFilter]
  | (string & {});

export const xAmzTargetPutSubscriptionFilterSchema: EnumSchema<XAmzTargetPutSubscriptionFilter> =
  s.enumOf<XAmzTargetPutSubscriptionFilter>(XAmzTargetPutSubscriptionFilter);
