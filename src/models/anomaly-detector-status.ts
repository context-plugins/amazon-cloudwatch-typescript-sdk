import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the anomaly detector is currently active. To change its status, use the enabled
 * parameter in the UpdateLogAnomalyDetector operation.
 */
export const AnomalyDetectorStatus = {
  Initializing: "INITIALIZING",
  Training: "TRAINING",
  Analyzing: "ANALYZING",
  Failed: "FAILED",
  Deleted: "DELETED",
  Paused: "PAUSED",
} as const;
export type AnomalyDetectorStatus =
  | (typeof AnomalyDetectorStatus)[keyof typeof AnomalyDetectorStatus]
  | (string & {});

export const anomalyDetectorStatusSchema: EnumSchema<AnomalyDetectorStatus> =
  s.enumOf<AnomalyDetectorStatus>(AnomalyDetectorStatus);
