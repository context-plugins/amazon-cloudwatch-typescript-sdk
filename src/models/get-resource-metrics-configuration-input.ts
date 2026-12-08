import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetResourceMetricsConfigurationInput = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services resource to retrieve the resource
   * metrics configuration for.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceMetricsConfigurationInputSchema: Schema<GetResourceMetricsConfigurationInput> =
  s.object<GetResourceMetricsConfigurationInput>(
    {
      resourceArn: s.string(),
      _keysMap: {
        resourceArn: "ResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
