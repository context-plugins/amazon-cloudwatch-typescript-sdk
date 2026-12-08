import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutStorageTierPolicy = {
  Logs20140328PutStorageTierPolicy: "Logs_20140328.PutStorageTierPolicy",
} as const;
export type XAmzTargetPutStorageTierPolicy =
  | (typeof XAmzTargetPutStorageTierPolicy)[keyof typeof XAmzTargetPutStorageTierPolicy]
  | (string & {});

export const xAmzTargetPutStorageTierPolicySchema: EnumSchema<XAmzTargetPutStorageTierPolicy> =
  s.enumOf<XAmzTargetPutStorageTierPolicy>(XAmzTargetPutStorageTierPolicy);
