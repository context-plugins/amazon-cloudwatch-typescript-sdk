import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutDataProtectionPolicy = {
  Logs20140328PutDataProtectionPolicy: "Logs_20140328.PutDataProtectionPolicy",
} as const;
export type XAmzTargetPutDataProtectionPolicy =
  | (typeof XAmzTargetPutDataProtectionPolicy)[keyof typeof XAmzTargetPutDataProtectionPolicy]
  | (string & {});

export const xAmzTargetPutDataProtectionPolicySchema: EnumSchema<XAmzTargetPutDataProtectionPolicy> =
  s.enumOf<XAmzTargetPutDataProtectionPolicy>(XAmzTargetPutDataProtectionPolicy);
