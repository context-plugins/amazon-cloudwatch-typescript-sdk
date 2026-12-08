import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLogStream = {
  Logs20140328DeleteLogStream: "Logs_20140328.DeleteLogStream",
} as const;
export type XAmzTargetDeleteLogStream =
  | (typeof XAmzTargetDeleteLogStream)[keyof typeof XAmzTargetDeleteLogStream]
  | (string & {});

export const xAmzTargetDeleteLogStreamSchema: EnumSchema<XAmzTargetDeleteLogStream> =
  s.enumOf<XAmzTargetDeleteLogStream>(XAmzTargetDeleteLogStream);
