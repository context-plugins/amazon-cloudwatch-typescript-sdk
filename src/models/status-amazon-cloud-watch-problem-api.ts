import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the problem. */
export const StatusAmazonCloudWatchProblemApi = {
  Ignore: "IGNORE",
  Resolved: "RESOLVED",
  Pending: "PENDING",
  Recurring: "RECURRING",
  Recovering: "RECOVERING",
} as const;
export type StatusAmazonCloudWatchProblemApi =
  | (typeof StatusAmazonCloudWatchProblemApi)[keyof typeof StatusAmazonCloudWatchProblemApi]
  | (string & {});

export const statusAmazonCloudWatchProblemApiSchema: EnumSchema<StatusAmazonCloudWatchProblemApi> =
  s.enumOf<StatusAmazonCloudWatchProblemApi>(StatusAmazonCloudWatchProblemApi);
