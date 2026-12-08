import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteRetentionPolicy = {
  Logs20140328DeleteRetentionPolicy: "Logs_20140328.DeleteRetentionPolicy",
} as const;
export type XAmzTargetDeleteRetentionPolicy =
  | (typeof XAmzTargetDeleteRetentionPolicy)[keyof typeof XAmzTargetDeleteRetentionPolicy]
  | (string & {});

export const xAmzTargetDeleteRetentionPolicySchema: EnumSchema<XAmzTargetDeleteRetentionPolicy> =
  s.enumOf<XAmzTargetDeleteRetentionPolicy>(XAmzTargetDeleteRetentionPolicy);
