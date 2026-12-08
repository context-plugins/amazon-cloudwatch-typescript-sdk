import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatisticSet = {
  /** The number of samples used for the statistic set. */
  sampleCount: number;
  /** The sum of values for the sample set. */
  sum: number;
  /** The minimum value of the sample set. */
  minimum: number;
  /** The maximum value of the sample set. */
  maximum: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statisticSetSchema: Schema<StatisticSet> = s.object<StatisticSet>(
  {
    sampleCount: s.float64(),
    sum: s.float64(),
    minimum: s.float64(),
    maximum: s.float64(),
    _keysMap: {
      sampleCount: "SampleCount",
      sum: "Sum",
      minimum: "Minimum",
      maximum: "Maximum",
    },
  },
  { additionalProperties: s.json() },
);
