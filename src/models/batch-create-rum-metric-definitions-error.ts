import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metricDefinitionRequestSchema, type MetricDefinitionRequest } from "./metric-definition-request.js";

export type BatchCreateRumMetricDefinitionsError = {
  metricDefinition: MetricDefinitionRequest;
  /** The error code. */
  errorCode: string;
  /** The error message for this metric definition. */
  errorMessage: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateRumMetricDefinitionsErrorSchema: Schema<BatchCreateRumMetricDefinitionsError> =
  s.object<BatchCreateRumMetricDefinitionsError>(
    {
      metricDefinition: metricDefinitionRequestSchema,
      errorCode: s.string(),
      errorMessage: s.string(),
      _keysMap: {
        metricDefinition: "MetricDefinition",
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
      },
    },
    { additionalProperties: s.json() },
  );
