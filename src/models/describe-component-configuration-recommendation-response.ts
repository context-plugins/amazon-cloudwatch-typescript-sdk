import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeComponentConfigurationRecommendationResponse = {
  /**
   * The recommended configuration settings of the component. The value is the escaped JSON of the
   * configuration.
   */
  componentConfiguration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComponentConfigurationRecommendationResponseSchema: Schema<DescribeComponentConfigurationRecommendationResponse> =
  s.object<DescribeComponentConfigurationRecommendationResponse>(
    {
      componentConfiguration: s.optional(s.string()),
      _keysMap: {
        componentConfiguration: "ComponentConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
