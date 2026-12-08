import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Filters the results by log group class to include only log groups of the specified class. */
export const LogGroupClassAmazonCloudWatchOperationsApi = {
  Standard: "STANDARD",
  InfrequentAccess: "INFREQUENT_ACCESS",
  Delivery: "DELIVERY",
  Essentials: "ESSENTIALS",
} as const;
export type LogGroupClassAmazonCloudWatchOperationsApi =
  | (typeof LogGroupClassAmazonCloudWatchOperationsApi)[keyof typeof LogGroupClassAmazonCloudWatchOperationsApi]
  | (string & {});

export const logGroupClassAmazonCloudWatchOperationsApiSchema: EnumSchema<LogGroupClassAmazonCloudWatchOperationsApi> =
  s.enumOf<LogGroupClassAmazonCloudWatchOperationsApi>(LogGroupClassAmazonCloudWatchOperationsApi);
