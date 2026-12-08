import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutRetentionPolicy = {
  Logs20140328PutRetentionPolicy: "Logs_20140328.PutRetentionPolicy",
} as const;
export type XAmzTargetPutRetentionPolicy =
  | (typeof XAmzTargetPutRetentionPolicy)[keyof typeof XAmzTargetPutRetentionPolicy]
  | (string & {});

export const xAmzTargetPutRetentionPolicySchema: EnumSchema<XAmzTargetPutRetentionPolicy> =
  s.enumOf<XAmzTargetPutRetentionPolicy>(XAmzTargetPutRetentionPolicy);
