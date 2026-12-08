import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLogGroupFieldsRequest = {
  /**
   * The name of the log group to search. You must include either logGroupIdentifier or
   * logGroupName, but not both.
   */
  logGroupName?: string;
  /**
   * The time to set as the center of the query. If you specify time, the 8 minutes before and 8
   * minutes after this time are searched. If you omit time, the most recent 15 minutes up to the
   * current time are searched. The time value is specified as epoch time, which is the number of
   * seconds since January 1, 1970, 00:00:00 UTC.
   */
  time?: number;
  /**
   * Specify either the name or ARN of the log group to view. If the log group is in a source
   * account and you are using a monitoring account, you must specify the ARN. You must include
   * either logGroupIdentifier or logGroupName, but not both.
   */
  logGroupIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogGroupFieldsRequestSchema: Schema<GetLogGroupFieldsRequest> =
  s.object<GetLogGroupFieldsRequest>(
    {
      logGroupName: s.optional(s.string()),
      time: s.optional(s.int()),
      logGroupIdentifier: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
