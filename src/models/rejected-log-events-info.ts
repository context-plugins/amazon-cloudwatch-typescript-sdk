import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectedLogEventsInfo = {
  /** The index of the first log event that is too new. This field is inclusive. */
  tooNewLogEventStartIndex?: number;
  /** The index of the last log event that is too old. This field is exclusive. */
  tooOldLogEventEndIndex?: number;
  /** The expired log events. */
  expiredLogEventEndIndex?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectedLogEventsInfoSchema: Schema<RejectedLogEventsInfo> = s.object<RejectedLogEventsInfo>(
  {
    tooNewLogEventStartIndex: s.optional(s.int()),
    tooOldLogEventEndIndex: s.optional(s.int()),
    expiredLogEventEndIndex: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
