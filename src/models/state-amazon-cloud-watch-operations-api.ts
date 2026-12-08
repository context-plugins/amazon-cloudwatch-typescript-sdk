import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the current state of this anomaly. If it is still being treated as an anomaly, the
 * value is Active. If you have suppressed this anomaly by using the UpdateAnomaly operation, the
 * value is Suppressed. If this behavior is now considered to be normal, the value is Baseline.
 */
export const StateAmazonCloudWatchOperationsApi = {
  Active: "Active",
  Suppressed: "Suppressed",
  Baseline: "Baseline",
} as const;
export type StateAmazonCloudWatchOperationsApi =
  | (typeof StateAmazonCloudWatchOperationsApi)[keyof typeof StateAmazonCloudWatchOperationsApi]
  | (string & {});

export const stateAmazonCloudWatchOperationsApiSchema: EnumSchema<StateAmazonCloudWatchOperationsApi> =
  s.enumOf<StateAmazonCloudWatchOperationsApi>(StateAmazonCloudWatchOperationsApi);
