import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartQuery = {
  Logs20140328StartQuery: "Logs_20140328.StartQuery",
} as const;
export type XAmzTargetStartQuery =
  | (typeof XAmzTargetStartQuery)[keyof typeof XAmzTargetStartQuery]
  | (string & {});

export const xAmzTargetStartQuerySchema: EnumSchema<XAmzTargetStartQuery> =
  s.enumOf<XAmzTargetStartQuery>(XAmzTargetStartQuery);
