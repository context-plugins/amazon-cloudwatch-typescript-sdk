import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rejectedEntityInfoSchema, type RejectedEntityInfo } from "./rejected-entity-info.js";
import { rejectedLogEventsInfoSchema, type RejectedLogEventsInfo } from "./rejected-log-events-info.js";

export type PutLogEventsResponse = {
  /**
   * The next sequence token. This field has been deprecated. The sequence token is now ignored in
   * PutLogEvents actions. PutLogEvents actions are always accepted even if the sequence token is
   * not valid. You can use parallel PutLogEvents actions on the same log stream and you do not need
   * to wait for the response of a previous PutLogEvents action to obtain the nextSequenceToken
   * value.
   */
  nextSequenceToken?: string;
  rejectedLogEventsInfo?: RejectedLogEventsInfo;
  rejectedEntityInfo?: RejectedEntityInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putLogEventsResponseSchema: Schema<PutLogEventsResponse> = s.object<PutLogEventsResponse>(
  {
    nextSequenceToken: s.optional(s.string()),
    rejectedLogEventsInfo: s.optional(s.lazy(() => rejectedLogEventsInfoSchema)),
    rejectedEntityInfo: s.optional(s.lazy(() => rejectedEntityInfoSchema)),
  },
  { additionalProperties: s.json() },
);
