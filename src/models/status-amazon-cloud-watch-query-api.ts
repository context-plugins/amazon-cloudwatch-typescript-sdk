import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Limits the returned queries to only those that have the specified status. Valid values are
 * Cancelled, Complete, Failed, Running, and Scheduled.
 */
export const StatusAmazonCloudWatchQueryApi = {
  Scheduled: "Scheduled",
  Running: "Running",
  Complete: "Complete",
  Failed: "Failed",
  Cancelled: "Cancelled",
  Timeout: "Timeout",
  Unknown: "Unknown",
} as const;
export type StatusAmazonCloudWatchQueryApi =
  | (typeof StatusAmazonCloudWatchQueryApi)[keyof typeof StatusAmazonCloudWatchQueryApi]
  | (string & {});

export const statusAmazonCloudWatchQueryApiSchema: EnumSchema<StatusAmazonCloudWatchQueryApi> =
  s.enumOf<StatusAmazonCloudWatchQueryApi>(StatusAmazonCloudWatchQueryApi);
