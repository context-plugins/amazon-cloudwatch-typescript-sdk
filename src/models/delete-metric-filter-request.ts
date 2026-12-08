import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteMetricFilterRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** The name of the metric filter. */
  filterName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMetricFilterRequestSchema: Schema<DeleteMetricFilterRequest> =
  s.object<DeleteMetricFilterRequest>(
    {
      logGroupName: s.string(),
      filterName: s.string(),
    },
    { additionalProperties: s.json() },
  );
