import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricTransformationSchema, type MetricTransformation } from "./metric-transformation.js";

export type PutMetricFilterRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** A name for the metric filter. */
  filterName: string;
  /** A filter pattern for extracting metric data out of ingested log events. */
  filterPattern: string;
  /** A collection of information that defines how metric data gets emitted. */
  metricTransformations: MetricTransformation[];
  /**
   * This parameter is valid only for log groups that have an active log transformer. For more
   * information about log transformers, see PutTransformer. If the log group uses either a
   * log-group level or account-level transformer, and you specify true, the metric filter will be
   * applied on the transformed version of the log events instead of the original ingested log
   * events.
   */
  applyOnTransformedLogs?: boolean;
  /**
   * A filter expression that specifies which log events should be processed by this metric filter
   * based on system fields such as source account and source region. Uses selection criteria syntax
   * with operators like =, !=, AND, OR, IN, NOT IN. Example: \@aws.region = "us-east-1" or
   * \@aws.account IN ["123456789012", "987654321098"]. Maximum length: 2000 characters.
   */
  fieldSelectionCriteria?: string;
  /**
   * A list of system fields to emit as additional dimensions in the generated metrics. Valid values
   * are \@aws.account and \@aws.region. These dimensions help identify the source of centralized
   * log data and count toward the total dimension limit for metric filters.
   */
  emitSystemFieldDimensions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putMetricFilterRequestSchema: Schema<PutMetricFilterRequest> = s.object<PutMetricFilterRequest>(
  {
    logGroupName: s.string(),
    filterName: s.string(),
    filterPattern: s.string(),
    metricTransformations: s.array(s.lazy(() => metricTransformationSchema)),
    applyOnTransformedLogs: s.optional(s.boolean()),
    fieldSelectionCriteria: s.optional(s.string()),
    emitSystemFieldDimensions: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
