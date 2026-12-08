import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLogEventsRequest = {
  /**
   * The name of the log group. You must include either logGroupIdentifier or logGroupName, but not
   * both.
   */
  logGroupName?: string;
  /**
   * Specify either the name or ARN of the log group to view events from. If the log group is in a
   * source account and you are using a monitoring account, you must use the log group ARN. You must
   * include either logGroupIdentifier or logGroupName, but not both.
   */
  logGroupIdentifier?: string;
  /** The name of the log stream. */
  logStreamName: string;
  /**
   * The start of the time range, expressed as the number of milliseconds after Jan 1, 1970 00:00:00
   * UTC. Events with a timestamp equal to this time or later than this time are included. Events
   * with a timestamp earlier than this time are not included. Set startTime explicitly to reduce
   * the chances of empty pages in the response.
   */
  startTime?: number;
  /**
   * The end of the time range, expressed as the number of milliseconds after Jan 1, 1970 00:00:00
   * UTC. Events with a timestamp equal to or later than this time are not included.
   */
  endTime?: number;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of log events returned. If you don't specify a limit, the default is as many
   * log events as can fit in a response size of 1 MB (up to 10,000 log events).
   */
  limit?: number;
  /**
   * If the value is true, the earliest log events are returned first. If the value is false, the
   * latest log events are returned first. The default value is false. If you are using a previous
   * nextForwardToken value as the nextToken in this operation, you must specify true for
   * startFromHead.
   */
  startFromHead?: boolean;
  /**
   * Specify true to display the log event fields with all sensitive data unmasked and visible. The
   * default is false. To use this operation with this parameter, you must be signed into an account
   * with the logs:Unmask permission.
   */
  unmask?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogEventsRequestSchema: Schema<GetLogEventsRequest> = s.object<GetLogEventsRequest>(
  {
    logGroupName: s.optional(s.string()),
    logGroupIdentifier: s.optional(s.string()),
    logStreamName: s.string(),
    startTime: s.optional(s.int()),
    endTime: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    limit: s.optional(s.int()),
    startFromHead: s.optional(s.boolean()),
    unmask: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
