import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartLiveTail = {
  Logs20140328StartLiveTail: "Logs_20140328.StartLiveTail",
} as const;
export type XAmzTargetStartLiveTail =
  | (typeof XAmzTargetStartLiveTail)[keyof typeof XAmzTargetStartLiveTail]
  | (string & {});

export const xAmzTargetStartLiveTailSchema: EnumSchema<XAmzTargetStartLiveTail> =
  s.enumOf<XAmzTargetStartLiveTail>(XAmzTargetStartLiveTail);
