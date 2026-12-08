import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { datapointSchema, type Datapoint } from "./datapoint.js";

export type GetMetricStatisticsOutput = {
  /** A label for the specified metric. */
  label?: string;
  /** The data points for the specified metric. */
  datapoints?: Datapoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricStatisticsOutputSchema: Schema<GetMetricStatisticsOutput> =
  s.object<GetMetricStatisticsOutput>(
    {
      label: s.optional(s.string()),
      datapoints: s.optional(s.array(s.lazy(() => datapointSchema))),
      _keysMap: {
        label: "Label",
        datapoints: "Datapoints",
      },
    },
    { additionalProperties: s.json() },
  );
