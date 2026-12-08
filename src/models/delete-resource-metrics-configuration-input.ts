import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteResourceMetricsConfigurationInput = {
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services resource to delete the resource
   * metrics configuration for.
   */
  resourceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteResourceMetricsConfigurationInputSchema: Schema<DeleteResourceMetricsConfigurationInput> =
  s.object<DeleteResourceMetricsConfigurationInput>(
    {
      resourceArn: s.string(),
      _keysMap: {
        resourceArn: "ResourceArn",
      },
    },
    { additionalProperties: s.json() },
  );
