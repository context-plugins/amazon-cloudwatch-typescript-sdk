import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLogAnomalyDetector = {
  Logs20140328DeleteLogAnomalyDetector: "Logs_20140328.DeleteLogAnomalyDetector",
} as const;
export type XAmzTargetDeleteLogAnomalyDetector =
  | (typeof XAmzTargetDeleteLogAnomalyDetector)[keyof typeof XAmzTargetDeleteLogAnomalyDetector]
  | (string & {});

export const xAmzTargetDeleteLogAnomalyDetectorSchema: EnumSchema<XAmzTargetDeleteLogAnomalyDetector> =
  s.enumOf<XAmzTargetDeleteLogAnomalyDetector>(XAmzTargetDeleteLogAnomalyDetector);
