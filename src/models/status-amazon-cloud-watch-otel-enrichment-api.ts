import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of OTel enrichment for the account. Valid values are Running (enrichment is enabled)
 * and Stopped (enrichment is disabled).
 */
export const StatusAmazonCloudWatchOTelEnrichmentApi = {
  Running: "Running",
  Stopped: "Stopped",
} as const;
export type StatusAmazonCloudWatchOTelEnrichmentApi =
  | (typeof StatusAmazonCloudWatchOTelEnrichmentApi)[keyof typeof StatusAmazonCloudWatchOTelEnrichmentApi]
  | (string & {});

export const statusAmazonCloudWatchOTelEnrichmentApiSchema: EnumSchema<StatusAmazonCloudWatchOTelEnrichmentApi> =
  s.enumOf<StatusAmazonCloudWatchOTelEnrichmentApi>(StatusAmazonCloudWatchOTelEnrichmentApi);
