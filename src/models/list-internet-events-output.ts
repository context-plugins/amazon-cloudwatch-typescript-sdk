import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { internetEventSummarySchema, type InternetEventSummary } from "./internet-event-summary.js";

export type ListInternetEventsOutput = {
  /** A set of internet events returned for the list operation. */
  internetEvents: InternetEventSummary[];
  /** The token for the next set of results. You receive this token from a previous call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInternetEventsOutputSchema: Schema<ListInternetEventsOutput> =
  s.object<ListInternetEventsOutput>(
    {
      internetEvents: s.array(s.lazy(() => internetEventSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        internetEvents: "InternetEvents",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
