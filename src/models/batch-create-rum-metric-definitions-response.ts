import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchCreateRumMetricDefinitionsErrorSchema,
  type BatchCreateRumMetricDefinitionsError,
} from "./batch-create-rum-metric-definitions-error.js";
import { metricDefinitionSchema, type MetricDefinition } from "./metric-definition.js";

export type BatchCreateRumMetricDefinitionsResponse = {
  /** An array of error objects, if the operation caused any errors. */
  errors: BatchCreateRumMetricDefinitionsError[];
  /** An array of structures that define the extended metrics. */
  metricDefinitions?: MetricDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchCreateRumMetricDefinitionsResponseSchema: Schema<BatchCreateRumMetricDefinitionsResponse> =
  s.object<BatchCreateRumMetricDefinitionsResponse>(
    {
      errors: s.array(s.lazy(() => batchCreateRumMetricDefinitionsErrorSchema)),
      metricDefinitions: s.optional(s.array(s.lazy(() => metricDefinitionSchema))),
      _keysMap: {
        errors: "Errors",
        metricDefinitions: "MetricDefinitions",
      },
    },
    { additionalProperties: s.json() },
  );
