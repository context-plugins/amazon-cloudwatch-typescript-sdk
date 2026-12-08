import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDestinationPolicy = {
  Logs20140328PutDestinationPolicy: "Logs_20140328.PutDestinationPolicy",
} as const;
export type XAmzTargetPutDestinationPolicy =
  | (typeof XAmzTargetPutDestinationPolicy)[keyof typeof XAmzTargetPutDestinationPolicy]
  | (string & {});

export const xAmzTargetPutDestinationPolicySchema: EnumSchema<XAmzTargetPutDestinationPolicy> =
  s.enumOf<XAmzTargetPutDestinationPolicy>(XAmzTargetPutDestinationPolicy);
