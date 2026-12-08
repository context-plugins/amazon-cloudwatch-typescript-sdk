import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tierAmazonCloudWatchOperationsApiSchema,
  type TierAmazonCloudWatchOperationsApi,
} from "./tier-amazon-cloud-watch-operations-api.js";

export type UpdateComponentConfigurationRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** Indicates whether the application component is monitored. */
  monitor?: boolean;
  /** The tier of the application component. */
  tier?: TierAmazonCloudWatchOperationsApi;
  /**
   * The configuration settings of the component. The value is the escaped JSON of the
   * configuration. For more information about the JSON format, see Working with JSON. You can send
   * a request to DescribeComponentConfigurationRecommendation to see the recommended configuration
   * for a component. For the complete format of the component configuration file, see Component
   * Configuration.
   */
  componentConfiguration?: string;
  /** Automatically configures the component by applying the recommended configurations. */
  autoConfigEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateComponentConfigurationRequestSchema: Schema<UpdateComponentConfigurationRequest> =
  s.object<UpdateComponentConfigurationRequest>(
    {
      resourceGroupName: s.string(),
      componentName: s.string(),
      monitor: s.optional(s.boolean()),
      tier: s.optional(s.lazy(() => tierAmazonCloudWatchOperationsApiSchema)),
      componentConfiguration: s.optional(s.string()),
      autoConfigEnabled: s.optional(s.boolean()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        componentName: "ComponentName",
        monitor: "Monitor",
        tier: "Tier",
        componentConfiguration: "ComponentConfiguration",
        autoConfigEnabled: "AutoConfigEnabled",
      },
    },
    { additionalProperties: s.json() },
  );
