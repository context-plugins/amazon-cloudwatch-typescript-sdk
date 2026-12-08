import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { outputLogEventSchema, type OutputLogEvent } from "./output-log-event.js";

export type GetLogEventsResponse = {
  /** The events. */
  events?: OutputLogEvent[];
  /**
   * The token for the next set of items in the forward direction. The token expires after 24 hours.
   * If you have reached the end of the stream, it returns the same token you passed in.
   */
  nextForwardToken?: string;
  /**
   * The token for the next set of items in the backward direction. The token expires after 24
   * hours. This token is not null. If you have reached the end of the stream, it returns the same
   * token you passed in.
   */
  nextBackwardToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogEventsResponseSchema: Schema<GetLogEventsResponse> = s.object<GetLogEventsResponse>(
  {
    events: s.optional(s.array(s.lazy(() => outputLogEventSchema))),
    nextForwardToken: s.optional(s.string()),
    nextBackwardToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
