import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the anomaly detector's training. */
export const StateValueAmazonCloudWatchAnomalyDetectorApi = {
  PendingTraining: "PENDING_TRAINING",
  TrainedInsufficientData: "TRAINED_INSUFFICIENT_DATA",
  Trained: "TRAINED",
} as const;
export type StateValueAmazonCloudWatchAnomalyDetectorApi =
  | (typeof StateValueAmazonCloudWatchAnomalyDetectorApi)[keyof typeof StateValueAmazonCloudWatchAnomalyDetectorApi]
  | (string & {});

export const stateValueAmazonCloudWatchAnomalyDetectorApiSchema: EnumSchema<StateValueAmazonCloudWatchAnomalyDetectorApi> =
  s.enumOf<StateValueAmazonCloudWatchAnomalyDetectorApi>(StateValueAmazonCloudWatchAnomalyDetectorApi);
