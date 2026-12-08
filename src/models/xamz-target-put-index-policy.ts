import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutIndexPolicy = {
  Logs20140328PutIndexPolicy: "Logs_20140328.PutIndexPolicy",
} as const;
export type XAmzTargetPutIndexPolicy =
  | (typeof XAmzTargetPutIndexPolicy)[keyof typeof XAmzTargetPutIndexPolicy]
  | (string & {});

export const xAmzTargetPutIndexPolicySchema: EnumSchema<XAmzTargetPutIndexPolicy> =
  s.enumOf<XAmzTargetPutIndexPolicy>(XAmzTargetPutIndexPolicy);
