import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateLogAnomalyDetector = {
  Logs20140328UpdateLogAnomalyDetector: "Logs_20140328.UpdateLogAnomalyDetector",
} as const;
export type XAmzTargetUpdateLogAnomalyDetector =
  | (typeof XAmzTargetUpdateLogAnomalyDetector)[keyof typeof XAmzTargetUpdateLogAnomalyDetector]
  | (string & {});

export const xAmzTargetUpdateLogAnomalyDetectorSchema: EnumSchema<XAmzTargetUpdateLogAnomalyDetector> =
  s.enumOf<XAmzTargetUpdateLogAnomalyDetector>(XAmzTargetUpdateLogAnomalyDetector);
