import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListAttachedLinksRequest = {
  /** Limits the number of returned links to the specified number. */
  maxResults?: number;
  /**
   * The token for the next set of items to return. You received this token from a previous call.
   */
  nextToken?: string;
  /** The ARN of the sink that you want to retrieve links for. */
  sinkIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAttachedLinksRequestSchema: Schema<ListAttachedLinksRequest> =
  s.object<ListAttachedLinksRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      sinkIdentifier: s.string(),
      _keysMap: {
        maxResults: "MaxResults",
        nextToken: "NextToken",
        sinkIdentifier: "SinkIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
