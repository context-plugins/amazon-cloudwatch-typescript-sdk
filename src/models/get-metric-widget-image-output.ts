import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetMetricWidgetImageOutput = {
  /** The image of the graph, in the output format specified. The output is base64-encoded. */
  metricWidgetImage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getMetricWidgetImageOutputSchema: Schema<GetMetricWidgetImageOutput> =
  s.object<GetMetricWidgetImageOutput>(
    {
      metricWidgetImage: s.optional(s.string()),
      _keysMap: {
        metricWidgetImage: "MetricWidgetImage",
      },
    },
    { additionalProperties: s.json() },
  );
