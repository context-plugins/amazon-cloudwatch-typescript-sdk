import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  unitAmazonCloudWatchAmazonCloudwatchApiApiSchema,
  type UnitAmazonCloudWatchAmazonCloudwatchApiApi,
} from "./unit-amazon-cloud-watch-amazon-cloudwatch-api-api.js";

export type Datapoint = {
  /** The time stamp used for the data point. */
  timestamp?: Date;
  /** The number of metric values that contributed to the aggregate value of this data point. */
  sampleCount?: number;
  /** The average of the metric values that correspond to the data point. */
  average?: number;
  /** The sum of the metric values for the data point. */
  sum?: number;
  /** The minimum metric value for the data point. */
  minimum?: number;
  /** The maximum metric value for the data point. */
  maximum?: number;
  /** The standard unit for the data point. */
  unit?: UnitAmazonCloudWatchAmazonCloudwatchApiApi;
  /** The percentile statistic for the data point. */
  extendedStatistics?: Record<string, number>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datapointSchema: Schema<Datapoint> = s.object<Datapoint>(
  {
    timestamp: s.optional(s.dateTime()),
    sampleCount: s.optional(s.float64()),
    average: s.optional(s.float64()),
    sum: s.optional(s.float64()),
    minimum: s.optional(s.float64()),
    maximum: s.optional(s.float64()),
    unit: s.optional(s.lazy(() => unitAmazonCloudWatchAmazonCloudwatchApiApiSchema)),
    extendedStatistics: s.optional(s.record(s.string(), s.float64())),
    _keysMap: {
      timestamp: "Timestamp",
      sampleCount: "SampleCount",
      average: "Average",
      sum: "Sum",
      minimum: "Minimum",
      maximum: "Maximum",
      unit: "Unit",
      extendedStatistics: "ExtendedStatistics",
    },
  },
  { additionalProperties: s.json() },
);
