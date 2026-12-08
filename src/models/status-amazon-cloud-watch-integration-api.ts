import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of this resource. */
export const StatusAmazonCloudWatchIntegrationApi = {
  Active: "ACTIVE",
  NotFound: "NOT_FOUND",
  Error: "ERROR",
} as const;
export type StatusAmazonCloudWatchIntegrationApi =
  | (typeof StatusAmazonCloudWatchIntegrationApi)[keyof typeof StatusAmazonCloudWatchIntegrationApi]
  | (string & {});

export const statusAmazonCloudWatchIntegrationApiSchema: EnumSchema<StatusAmazonCloudWatchIntegrationApi> =
  s.enumOf<StatusAmazonCloudWatchIntegrationApi>(StatusAmazonCloudWatchIntegrationApi);
