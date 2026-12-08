import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricTransformationSchema, type MetricTransformation } from "./metric-transformation.js";

export type MetricFilter = {
  /** The name of the metric filter. */
  filterName?: string;
  filterPattern?: string;
  /** The metric transformations. */
  metricTransformations?: MetricTransformation[];
  /**
   * The creation time of the metric filter, expressed as the number of milliseconds after Jan 1,
   * 1970 00:00:00 UTC.
   */
  creationTime?: number;
  /** The name of the log group. */
  logGroupName?: string;
  /**
   * This parameter is valid only for log groups that have an active log transformer. For more
   * information about log transformers, see PutTransformer. If this value is true, the metric
   * filter is applied on the transformed version of the log events instead of the original ingested
   * log events.
   */
  applyOnTransformedLogs?: boolean;
  /**
   * The filter expression that specifies which log events are processed by this metric filter based
   * on system fields. Returns the fieldSelectionCriteria value if it was specified when the metric
   * filter was created.
   */
  fieldSelectionCriteria?: string;
  /**
   * The list of system fields that are emitted as additional dimensions in the generated metrics.
   * Returns the emitSystemFieldDimensions value if it was specified when the metric filter was
   * created.
   */
  emitSystemFieldDimensions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricFilterSchema: Schema<MetricFilter> = s.object<MetricFilter>(
  {
    filterName: s.optional(s.string()),
    filterPattern: s.optional(s.string()),
    metricTransformations: s.optional(s.array(s.lazy(() => metricTransformationSchema))),
    creationTime: s.optional(s.int()),
    logGroupName: s.optional(s.string()),
    applyOnTransformedLogs: s.optional(s.boolean()),
    fieldSelectionCriteria: s.optional(s.string()),
    emitSystemFieldDimensions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
