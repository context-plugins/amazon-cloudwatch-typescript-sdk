import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetLogAnomalyDetector = {
  Logs20140328GetLogAnomalyDetector: "Logs_20140328.GetLogAnomalyDetector",
} as const;
export type XAmzTargetGetLogAnomalyDetector =
  | (typeof XAmzTargetGetLogAnomalyDetector)[keyof typeof XAmzTargetGetLogAnomalyDetector]
  | (string & {});

export const xAmzTargetGetLogAnomalyDetectorSchema: EnumSchema<XAmzTargetGetLogAnomalyDetector> =
  s.enumOf<XAmzTargetGetLogAnomalyDetector>(XAmzTargetGetLogAnomalyDetector);
