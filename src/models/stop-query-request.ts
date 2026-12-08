import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopQueryRequest = {
  /** The ID number of the query to stop. To find this ID number, use DescribeQueries. */
  queryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopQueryRequestSchema: Schema<StopQueryRequest> = s.object<StopQueryRequest>(
  {
    queryId: s.string(),
  },
  { additionalProperties: s.json() },
);
