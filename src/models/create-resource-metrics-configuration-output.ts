import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceMetricsConfigurationSchema,
  type ResourceMetricsConfiguration,
} from "./resource-metrics-configuration.js";

export type CreateResourceMetricsConfigurationOutput = {
  resourceMetricsConfiguration: ResourceMetricsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createResourceMetricsConfigurationOutputSchema: Schema<CreateResourceMetricsConfigurationOutput> =
  s.object<CreateResourceMetricsConfigurationOutput>(
    {
      resourceMetricsConfiguration: resourceMetricsConfigurationSchema,
      _keysMap: {
        resourceMetricsConfiguration: "ResourceMetricsConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
