import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLogRecordRequest = {
  /**
   * The pointer corresponding to the log event record you want to retrieve. You get this from the
   * response of a GetQueryResults operation. In that response, the value of the \@ptr field for a
   * log event is the value to use as logRecordPointer to retrieve that complete log event record.
   */
  logRecordPointer: string;
  /**
   * Specify true to display the log event fields with all sensitive data unmasked and visible. The
   * default is false. To use this operation with this parameter, you must be signed into an account
   * with the logs:Unmask permission.
   */
  unmask?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogRecordRequestSchema: Schema<GetLogRecordRequest> = s.object<GetLogRecordRequest>(
  {
    logRecordPointer: s.string(),
    unmask: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
