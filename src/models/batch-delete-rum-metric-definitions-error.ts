import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchDeleteRumMetricDefinitionsError = {
  /** The ID of the metric definition that caused this error. */
  metricDefinitionId: string;
  /** The error code. */
  errorCode: string;
  /** The error message for this metric definition. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteRumMetricDefinitionsErrorSchema: Schema<BatchDeleteRumMetricDefinitionsError> =
  s.object<BatchDeleteRumMetricDefinitionsError>(
    {
      metricDefinitionId: s.string(),
      errorCode: s.string(),
      errorMessage: s.string(),
      _keysMap: {
        metricDefinitionId: "MetricDefinitionId",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
