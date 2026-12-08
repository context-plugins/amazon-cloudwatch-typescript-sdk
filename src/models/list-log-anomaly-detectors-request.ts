import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLogAnomalyDetectorsRequest = {
  /**
   * Use this to optionally filter the results to only include anomaly detectors that are associated
   * with the specified log group.
   */
  filterLogGroupArn?: string;
  /**
   * The maximum number of items to return. If you don't specify a value, the default maximum value
   * of 50 items is used.
   */
  limit?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogAnomalyDetectorsRequestSchema: Schema<ListLogAnomalyDetectorsRequest> =
  s.object<ListLogAnomalyDetectorsRequest>(
    {
      filterLogGroupArn: s.optional(s.string()),
      limit: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
