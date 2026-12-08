import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSinksRequest = {
  /** Limits the number of returned links to the specified number. */
  maxResults?: number;
  /**
   * The token for the next set of items to return. You received this token from a previous call.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSinksRequestSchema: Schema<ListSinksRequest> = s.object<ListSinksRequest>(
  {
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
