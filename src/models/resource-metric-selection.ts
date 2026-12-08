import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceMetricSelection = {
  /**
   * The names of the metrics to collect for the resource. Amazon CloudWatch collects only the
   * metrics that you list here.
   */
  includeMetrics: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceMetricSelectionSchema: Schema<ResourceMetricSelection> =
  s.object<ResourceMetricSelection>(
    {
      includeMetrics: s.array(s.string()),
      _keysMap: {
        includeMetrics: "IncludeMetrics",
      },
    },
    { additionalProperties: s.json() },
  );
