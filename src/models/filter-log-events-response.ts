import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filteredLogEventSchema, type FilteredLogEvent } from "./filtered-log-event.js";
import { searchedLogStreamSchema, type SearchedLogStream } from "./searched-log-stream.js";

export type FilterLogEventsResponse = {
  /** The matched events. */
  events?: FilteredLogEvent[];
  /**
   * Important As of May 15, 2020, this parameter is no longer supported. This parameter returns an
   * empty list. Indicates which log streams have been searched and whether each has been searched
   * completely.
   */
  searchedLogStreams?: SearchedLogStream[];
  /**
   * The token for the next set of items in the sorting direction specified by the startFromHead
   * parameter in the first request. The token expires after 24 hours. If the results don't include
   * a nextToken, then pagination is finished.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterLogEventsResponseSchema: Schema<FilterLogEventsResponse> =
  s.object<FilterLogEventsResponse>(
    {
      events: s.optional(s.array(s.lazy(() => filteredLogEventSchema))),
      searchedLogStreams: s.optional(s.array(s.lazy(() => searchedLogStreamSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
