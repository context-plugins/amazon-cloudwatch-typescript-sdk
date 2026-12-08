import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLogGroupsForQueryRequest = {
  /**
   * The ID of the query to use. This query ID is from the response to your StartQuery operation.
   */
  queryId: string;
  nextToken?: string;
  /** Limits the number of returned log groups to the specified number. */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogGroupsForQueryRequestSchema: Schema<ListLogGroupsForQueryRequest> =
  s.object<ListLogGroupsForQueryRequest>(
    {
      queryId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
