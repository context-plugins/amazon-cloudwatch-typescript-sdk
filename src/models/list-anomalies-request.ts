import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { suppressionStateSchema, type SuppressionState } from "./suppression-state.js";

export type ListAnomaliesRequest = {
  /**
   * Use this to optionally limit the results to only the anomalies found by a certain anomaly
   * detector.
   */
  anomalyDetectorArn?: string;
  /**
   * You can specify this parameter if you want to the operation to return only anomalies that are
   * currently either suppressed or unsuppressed.
   */
  suppressionState?: SuppressionState;
  /**
   * The maximum number of items to return. If you don't specify a value, the default maximum value
   * of 50 items is used.
   */
  limit?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAnomaliesRequestSchema: Schema<ListAnomaliesRequest> = s.object<ListAnomaliesRequest>(
  {
    anomalyDetectorArn: s.optional(s.string()),
    suppressionState: s.optional(s.lazy(() => suppressionStateSchema)),
    limit: s.optional(s.int()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
