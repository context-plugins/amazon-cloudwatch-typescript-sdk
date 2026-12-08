import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method used to distribute log data to the destination. By default, log data is grouped by log
 * stream, but the grouping can be set to random for a more even distribution. This property is only
 * applicable when the destination is an Amazon Kinesis data stream.
 */
export const DistributionPutSubscriptionFilterRequest = {
  Random: "Random",
  ByLogStream: "ByLogStream",
} as const;
export type DistributionPutSubscriptionFilterRequest =
  | (typeof DistributionPutSubscriptionFilterRequest)[keyof typeof DistributionPutSubscriptionFilterRequest]
  | (string & {});

export const distributionPutSubscriptionFilterRequestSchema: EnumSchema<DistributionPutSubscriptionFilterRequest> =
  s.enumOf<DistributionPutSubscriptionFilterRequest>(DistributionPutSubscriptionFilterRequest);
