import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListLogGroupsForQueryResponse = {
  /** An array of the names and ARNs of the log groups that were processed in the query. */
  logGroupIdentifiers?: string[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogGroupsForQueryResponseSchema: Schema<ListLogGroupsForQueryResponse> =
  s.object<ListLogGroupsForQueryResponse>(
    {
      logGroupIdentifiers: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
