import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FilterLogEventsRequest = {
  /**
   * The name of the log group to search. You must include either logGroupIdentifier or
   * logGroupName, but not both.
   */
  logGroupName?: string;
  /**
   * Specify either the name or ARN of the log group to view log events from. If the log group is in
   * a source account and you are using a monitoring account, you must use the log group ARN. You
   * must include either logGroupIdentifier or logGroupName, but not both.
   */
  logGroupIdentifier?: string;
  /**
   * Filters the results to only logs from the log streams in this list. If you specify a value for
   * both logStreamNames and logStreamNamePrefix, the action returns an InvalidParameterException
   * error.
   */
  logStreamNames?: string[];
  /**
   * Filters the results to include only events from log streams that have names starting with this
   * prefix. If you specify a value for both logStreamNamePrefix and logStreamNames, the action
   * returns an InvalidParameterException error.
   */
  logStreamNamePrefix?: string;
  /**
   * The start of the time range, expressed as the number of milliseconds after Jan 1, 1970 00:00:00
   * UTC. Events with a timestamp before this time are not returned. Set startTime explicitly to
   * reduce the chances of empty pages in the response.
   */
  startTime?: number;
  /**
   * The end of the time range, expressed as the number of milliseconds after Jan 1, 1970 00:00:00
   * UTC. Events with a timestamp later than this time are not returned.
   */
  endTime?: number;
  /**
   * The filter pattern to use. For more information, see Filter and Pattern Syntax. If not
   * provided, all the events are matched.
   */
  filterPattern?: string;
  /**
   * The token for the next set of events to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** The maximum number of events to return. The default is 10,000 events. */
  limit?: number;
  /**
   * If the value is true, the earliest log events are returned first. If the value is false, the
   * latest log events are returned first. The default value is true. The startFromHead parameter
   * sets the sort direction on the first request. On subsequent requests, the nextToken determines
   * the sort direction. To continue paginating in the same direction, provide the returned
   * nextToken. If you provide both nextToken and startFromHead, the direction of the nextToken is
   * used. Setting startFromHead to false is supported only when startTime is on or after Jan 1,
   * 2024 00:00:00 UTC. A request with startFromHea
   */
  startFromHead?: boolean;
  /**
   * If the value is true, the operation attempts to provide responses that contain events from
   * multiple log streams within the log group, interleaved in a single response. If the value is
   * false, all the matched log events in the first log stream are searched first, then those in the
   * next log stream, and so on. Important As of June 17, 2019, this parameter is ignored and the
   * value is assumed to be true. The response from this operation always interleaves events from
   * multiple log streams within a log group.
   */
  interleaved?: boolean;
  /**
   * Specify true to display the log event fields with all sensitive data unmasked and visible. The
   * default is false. To use this operation with this parameter, you must be signed into an account
   * with the logs:Unmask permission.
   */
  unmask?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterLogEventsRequestSchema: Schema<FilterLogEventsRequest> = s.object<FilterLogEventsRequest>(
  {
    logGroupName: s.optional(s.string()),
    logGroupIdentifier: s.optional(s.string()),
    logStreamNames: s.optional(s.array(s.string())),
    logStreamNamePrefix: s.optional(s.string()),
    startTime: s.optional(s.int()),
    endTime: s.optional(s.int()),
    filterPattern: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    limit: s.optional(s.int()),
    startFromHead: s.optional(s.boolean()),
    interleaved: s.optional(s.boolean()),
    unmask: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
