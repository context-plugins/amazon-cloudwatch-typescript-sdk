import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetPutLogGroupDeletionProtection = {
  Logs20140328PutLogGroupDeletionProtection: "Logs_20140328.PutLogGroupDeletionProtection",
} as const;
export type XAmzTargetPutLogGroupDeletionProtection =
  | (typeof XAmzTargetPutLogGroupDeletionProtection)[keyof typeof XAmzTargetPutLogGroupDeletionProtection]
  | (string & {});

export const xAmzTargetPutLogGroupDeletionProtectionSchema: EnumSchema<XAmzTargetPutLogGroupDeletionProtection> =
  s.enumOf<XAmzTargetPutLogGroupDeletionProtection>(XAmzTargetPutLogGroupDeletionProtection);
