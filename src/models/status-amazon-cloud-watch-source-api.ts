import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the data source association. */
export const StatusAmazonCloudWatchSourceApi = {
  Active: "ACTIVE",
  Unhealthy: "UNHEALTHY",
  Failed: "FAILED",
  DataSourceDeleteInProgress: "DATA_SOURCE_DELETE_IN_PROGRESS",
} as const;
export type StatusAmazonCloudWatchSourceApi =
  | (typeof StatusAmazonCloudWatchSourceApi)[keyof typeof StatusAmazonCloudWatchSourceApi]
  | (string & {});

export const statusAmazonCloudWatchSourceApiSchema: EnumSchema<StatusAmazonCloudWatchSourceApi> =
  s.enumOf<StatusAmazonCloudWatchSourceApi>(StatusAmazonCloudWatchSourceApi);
