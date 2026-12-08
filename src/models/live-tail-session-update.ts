import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  liveTailSessionLogEventSchema,
  type LiveTailSessionLogEvent,
} from "./live-tail-session-log-event.js";
import { liveTailSessionMetadataSchema, type LiveTailSessionMetadata } from "./live-tail-session-metadata.js";

export type LiveTailSessionUpdate = {
  sessionMetadata?: LiveTailSessionMetadata;
  /**
   * An array, where each member of the array includes the information for one log event in the Live
   * Tail session. A sessionResults array can include as many as 500 log events. If the number of
   * log events matching the request exceeds 500 per second, the log events are sampled down to 500
   * log events to be included in each sessionUpdate structure.
   */
  sessionResults?: LiveTailSessionLogEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveTailSessionUpdateSchema: Schema<LiveTailSessionUpdate> = s.object<LiveTailSessionUpdate>(
  {
    sessionMetadata: s.optional(s.lazy(() => liveTailSessionMetadataSchema)),
    sessionResults: s.optional(s.array(s.lazy(() => liveTailSessionLogEventSchema))),
  },
  { additionalProperties: s.json() },
);
