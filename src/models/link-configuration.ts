import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logGroupConfigurationSchema, type LogGroupConfiguration } from "./log-group-configuration.js";
import { metricConfigurationSchema, type MetricConfiguration } from "./metric-configuration.js";

export type LinkConfiguration = {
  logGroupConfiguration?: LogGroupConfiguration;
  metricConfiguration?: MetricConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linkConfigurationSchema: Schema<LinkConfiguration> = s.object<LinkConfiguration>(
  {
    logGroupConfiguration: s.optional(s.lazy(() => logGroupConfigurationSchema)),
    metricConfiguration: s.optional(s.lazy(() => metricConfigurationSchema)),
    _keysMap: {
      logGroupConfiguration: "LogGroupConfiguration",
      metricConfiguration: "MetricConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
