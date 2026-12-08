import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationTypeSchema, type RecommendationType } from "./recommendation-type.js";
import {
  tierAmazonCloudWatchOperationsApiSchema,
  type TierAmazonCloudWatchOperationsApi,
} from "./tier-amazon-cloud-watch-operations-api.js";

export type DescribeComponentConfigurationRecommendationRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** The tier of the application component. */
  tier: TierAmazonCloudWatchOperationsApi;
  /**
   * The name of the workload. The name of the workload is required when the tier of the application
   * component is SAP_ASE_SINGLE_NODE or SAP_ASE_HIGH_AVAILABILITY.
   */
  workloadName?: string;
  /** The recommended configuration type. */
  recommendationType?: RecommendationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComponentConfigurationRecommendationRequestSchema: Schema<DescribeComponentConfigurationRecommendationRequest> =
  s.object<DescribeComponentConfigurationRecommendationRequest>(
    {
      resourceGroupName: s.string(),
      componentName: s.string(),
      tier: tierAmazonCloudWatchOperationsApiSchema,
      workloadName: s.optional(s.string()),
      recommendationType: s.optional(s.lazy(() => recommendationTypeSchema)),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        componentName: "ComponentName",
        tier: "Tier",
        workloadName: "WorkloadName",
        recommendationType: "RecommendationType",
      },
    },
    { additionalProperties: s.json() },
  );
