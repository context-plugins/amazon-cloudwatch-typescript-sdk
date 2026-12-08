import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryInfoSchema, type QueryInfo } from "./query-info.js";

export type DescribeQueriesResponse = {
  /** The list of queries that match the request. */
  queries?: QueryInfo[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQueriesResponseSchema: Schema<DescribeQueriesResponse> =
  s.object<DescribeQueriesResponse>(
    {
      queries: s.optional(s.array(s.lazy(() => queryInfoSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
