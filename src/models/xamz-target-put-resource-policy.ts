import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutResourcePolicy = {
  Logs20140328PutResourcePolicy: "Logs_20140328.PutResourcePolicy",
} as const;
export type XAmzTargetPutResourcePolicy =
  | (typeof XAmzTargetPutResourcePolicy)[keyof typeof XAmzTargetPutResourcePolicy]
  | (string & {});

export const xAmzTargetPutResourcePolicySchema: EnumSchema<XAmzTargetPutResourcePolicy> =
  s.enumOf<XAmzTargetPutResourcePolicy>(XAmzTargetPutResourcePolicy);
