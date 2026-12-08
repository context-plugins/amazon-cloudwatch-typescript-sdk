import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the current status of the anomaly detector. To pause an anomaly detector, use the
 * enabled parameter in the UpdateLogAnomalyDetector operation.
 */
export const AnomalyDetectorStatusLogsAnomalyDetector = {
  Initializing: "INITIALIZING",
  Training: "TRAINING",
  Analyzing: "ANALYZING",
  Failed: "FAILED",
  Deleted: "DELETED",
  Paused: "PAUSED",
} as const;
export type AnomalyDetectorStatusLogsAnomalyDetector =
  | (typeof AnomalyDetectorStatusLogsAnomalyDetector)[keyof typeof AnomalyDetectorStatusLogsAnomalyDetector]
  | (string & {});

export const anomalyDetectorStatusLogsAnomalyDetectorSchema: EnumSchema<AnomalyDetectorStatusLogsAnomalyDetector> =
  s.enumOf<AnomalyDetectorStatusLogsAnomalyDetector>(AnomalyDetectorStatusLogsAnomalyDetector);
