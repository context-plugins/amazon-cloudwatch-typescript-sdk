import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuntimeVersionsRequest = {
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent DescribeRuntimeVersions operation to retrieve the next set of results.
   */
  nextToken?: string;
  /**
   * Specify this parameter to limit how many runs are returned each time you use the
   * DescribeRuntimeVersions operation. If you omit this parameter, the default of 100 is used.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runtimeVersionsRequestSchema: Schema<RuntimeVersionsRequest> = s.object<RuntimeVersionsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
    },
  },
  { additionalProperties: s.json() },
);
