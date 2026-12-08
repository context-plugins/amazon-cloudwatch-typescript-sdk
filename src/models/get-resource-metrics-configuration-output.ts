import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceMetricsConfigurationSchema,
  type ResourceMetricsConfiguration,
} from "./resource-metrics-configuration.js";

export type GetResourceMetricsConfigurationOutput = {
  resourceMetricsConfiguration: ResourceMetricsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResourceMetricsConfigurationOutputSchema: Schema<GetResourceMetricsConfigurationOutput> =
  s.object<GetResourceMetricsConfigurationOutput>(
    {
      resourceMetricsConfiguration: resourceMetricsConfigurationSchema,
      _keysMap: {
        resourceMetricsConfiguration: "ResourceMetricsConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
