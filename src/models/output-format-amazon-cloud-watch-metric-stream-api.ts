import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The output format for the stream. Valid values are json, opentelemetry1.0, and opentelemetry0.7.
 * For more information about metric stream output formats, see Metric streams output formats.
 */
export const OutputFormatAmazonCloudWatchMetricStreamApi = {
  Json: "json",
  Opentelemetry07: "opentelemetry0.7",
  Opentelemetry10: "opentelemetry1.0",
} as const;
export type OutputFormatAmazonCloudWatchMetricStreamApi =
  | (typeof OutputFormatAmazonCloudWatchMetricStreamApi)[keyof typeof OutputFormatAmazonCloudWatchMetricStreamApi]
  | (string & {});

export const outputFormatAmazonCloudWatchMetricStreamApiSchema: EnumSchema<OutputFormatAmazonCloudWatchMetricStreamApi> =
  s.enumOf<OutputFormatAmazonCloudWatchMetricStreamApi>(OutputFormatAmazonCloudWatchMetricStreamApi);
