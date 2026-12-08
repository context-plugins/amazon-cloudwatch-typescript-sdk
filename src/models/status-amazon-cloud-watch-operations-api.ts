import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the import batch. Valid values are IN_PROGRESS, CANCELLED, COMPLETED and
 * FAILED.
 */
export const StatusAmazonCloudWatchOperationsApi = {
  InProgress: "IN_PROGRESS",
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusAmazonCloudWatchOperationsApi =
  | (typeof StatusAmazonCloudWatchOperationsApi)[keyof typeof StatusAmazonCloudWatchOperationsApi]
  | (string & {});

export const statusAmazonCloudWatchOperationsApiSchema: EnumSchema<StatusAmazonCloudWatchOperationsApi> =
  s.enumOf<StatusAmazonCloudWatchOperationsApi>(StatusAmazonCloudWatchOperationsApi);
