import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutAccountPolicy = {
  Logs20140328PutAccountPolicy: "Logs_20140328.PutAccountPolicy",
} as const;
export type XAmzTargetPutAccountPolicy =
  | (typeof XAmzTargetPutAccountPolicy)[keyof typeof XAmzTargetPutAccountPolicy]
  | (string & {});

export const xAmzTargetPutAccountPolicySchema: EnumSchema<XAmzTargetPutAccountPolicy> =
  s.enumOf<XAmzTargetPutAccountPolicy>(XAmzTargetPutAccountPolicy);
