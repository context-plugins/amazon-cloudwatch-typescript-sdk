import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { orderBySchema, type OrderBy } from "./order-by.js";

export type DescribeLogStreamsRequest = {
  /**
   * The name of the log group. You must include either logGroupIdentifier or logGroupName, but not
   * both.
   */
  logGroupName?: string;
  /**
   * Specify either the name or ARN of the log group to view. If the log group is in a source
   * account and you are using a monitoring account, you must use the log group ARN. You must
   * include either logGroupIdentifier or logGroupName, but not both.
   */
  logGroupIdentifier?: string;
  /** The prefix to match. If orderBy is LastEventTime, you cannot specify this parameter. */
  logStreamNamePrefix?: string;
  /**
   * If the value is LogStreamName, the results are ordered by log stream name. If the value is
   * LastEventTime, the results are ordered by the event time. The default value is LogStreamName.
   * If you order the results by event time, you cannot specify the logStreamNamePrefix parameter.
   * lastEventTimestamp represents the time of the most recent log event in the log stream in
   * CloudWatch Logs. This number is expressed as the number of milliseconds after Jan 1, 1970
   * 00:00:00 UTC. lastEventTimestamp updates on an eventual consistency basis. It typically updates
   * in less than an hour from ingestion, but in ra
   */
  orderBy?: OrderBy;
  /**
   * If the value is true, results are returned in descending order. If the value is to false,
   * results are returned in ascending order. The default value is false.
   */
  descending?: boolean;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items returned. If you don't specify a value, the default is up to 50
   * items.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLogStreamsRequestSchema: Schema<DescribeLogStreamsRequest> =
  s.object<DescribeLogStreamsRequest>(
    {
      logGroupName: s.optional(s.string()),
      logGroupIdentifier: s.optional(s.string()),
      logStreamNamePrefix: s.optional(s.string()),
      orderBy: s.optional(s.lazy(() => orderBySchema)),
      descending: s.optional(s.boolean()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
