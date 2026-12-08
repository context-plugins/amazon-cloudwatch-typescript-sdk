import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListAnomalies = {
  Logs20140328ListAnomalies: "Logs_20140328.ListAnomalies",
} as const;
export type XAmzTargetListAnomalies =
  | (typeof XAmzTargetListAnomalies)[keyof typeof XAmzTargetListAnomalies]
  | (string & {});

export const xAmzTargetListAnomaliesSchema: EnumSchema<XAmzTargetListAnomalies> =
  s.enumOf<XAmzTargetListAnomalies>(XAmzTargetListAnomalies);
