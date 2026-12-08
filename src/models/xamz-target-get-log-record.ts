import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLogRecord = {
  Logs20140328GetLogRecord: "Logs_20140328.GetLogRecord",
} as const;
export type XAmzTargetGetLogRecord =
  | (typeof XAmzTargetGetLogRecord)[keyof typeof XAmzTargetGetLogRecord]
  | (string & {});

export const xAmzTargetGetLogRecordSchema: EnumSchema<XAmzTargetGetLogRecord> =
  s.enumOf<XAmzTargetGetLogRecord>(XAmzTargetGetLogRecord);
