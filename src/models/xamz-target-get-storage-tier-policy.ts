import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetStorageTierPolicy = {
  Logs20140328GetStorageTierPolicy: "Logs_20140328.GetStorageTierPolicy",
} as const;
export type XAmzTargetGetStorageTierPolicy =
  | (typeof XAmzTargetGetStorageTierPolicy)[keyof typeof XAmzTargetGetStorageTierPolicy]
  | (string & {});

export const xAmzTargetGetStorageTierPolicySchema: EnumSchema<XAmzTargetGetStorageTierPolicy> =
  s.enumOf<XAmzTargetGetStorageTierPolicy>(XAmzTargetGetStorageTierPolicy);
