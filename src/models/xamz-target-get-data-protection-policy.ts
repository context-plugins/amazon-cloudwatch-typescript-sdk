import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetDataProtectionPolicy = {
  Logs20140328GetDataProtectionPolicy: "Logs_20140328.GetDataProtectionPolicy",
} as const;
export type XAmzTargetGetDataProtectionPolicy =
  | (typeof XAmzTargetGetDataProtectionPolicy)[keyof typeof XAmzTargetGetDataProtectionPolicy]
  | (string & {});

export const xAmzTargetGetDataProtectionPolicySchema: EnumSchema<XAmzTargetGetDataProtectionPolicy> =
  s.enumOf<XAmzTargetGetDataProtectionPolicy>(XAmzTargetGetDataProtectionPolicy);
