import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { inputLogEventSchema, type InputLogEvent } from "./input-log-event.js";
import { logsEntitySchema, type LogsEntity } from "./logs-entity.js";

export type PutLogEventsRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** The name of the log stream. */
  logStreamName: string;
  /** The log events. */
  logEvents: InputLogEvent[];
  /**
   * The sequence token obtained from the response of the previous PutLogEvents call. The
   * sequenceToken parameter is now ignored in PutLogEvents actions. PutLogEvents actions are now
   * accepted and never return InvalidSequenceTokenException or DataAlreadyAcceptedException even if
   * the sequence token is not valid.
   */
  sequenceToken?: string;
  entity?: LogsEntity;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putLogEventsRequestSchema: Schema<PutLogEventsRequest> = s.object<PutLogEventsRequest>(
  {
    logGroupName: s.string(),
    logStreamName: s.string(),
    logEvents: s.array(s.lazy(() => inputLogEventSchema)),
    sequenceToken: s.optional(s.string()),
    entity: s.optional(s.lazy(() => logsEntitySchema)),
  },
  { additionalProperties: s.json() },
);
