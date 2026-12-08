import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDeleteRumMetricDefinitionsErrorSchema,
  type BatchDeleteRumMetricDefinitionsError,
} from "./batch-delete-rum-metric-definitions-error.js";

export type BatchDeleteRumMetricDefinitionsResponse = {
  /** An array of error objects, if the operation caused any errors. */
  errors: BatchDeleteRumMetricDefinitionsError[];
  /** The IDs of the metric definitions that were deleted. */
  metricDefinitionIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteRumMetricDefinitionsResponseSchema: Schema<BatchDeleteRumMetricDefinitionsResponse> =
  s.object<BatchDeleteRumMetricDefinitionsResponse>(
    {
      errors: s.array(s.lazy(() => batchDeleteRumMetricDefinitionsErrorSchema)),
      metricDefinitionIds: s.optional(s.array(s.string())),
      _keysMap: {
        errors: "Errors",
        metricDefinitionIds: "MetricDefinitionIds",
      },
    },
    { additionalProperties: s.json() },
  );
