import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetQueryResultsRequest = {
  /** The ID number of the query. */
  queryId: string;
  /** The token for the next set of items to return. The token expires after 1 hour. */
  nextToken?: string;
  /**
   * The maximum number of log events to return in the response. The maximum is 10,000 log events
   * per request. You can retrieve up to 100,000 log event results from a query by paginating with
   * the nextToken.
   */
  maxItems?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryResultsRequestSchema: Schema<GetQueryResultsRequest> = s.object<GetQueryResultsRequest>(
  {
    queryId: s.string(),
    nextToken: s.optional(s.string()),
    maxItems: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
