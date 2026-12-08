import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the value is LogStreamName, the results are ordered by log stream name. If the value is
 * LastEventTime, the results are ordered by the event time. The default value is LogStreamName. If
 * you order the results by event time, you cannot specify the logStreamNamePrefix parameter.
 * lastEventTimestamp represents the time of the most recent log event in the log stream in
 * CloudWatch Logs. This number is expressed as the number of milliseconds after Jan 1, 1970
 * 00:00:00 UTC. lastEventTimestamp updates on an eventual consistency basis. It typically updates
 * in less than an hour from ingestion, but in ra
 */
export const OrderBy = {
  LogStreamName: "LogStreamName",
  LastEventTime: "LastEventTime",
} as const;
export type OrderBy = (typeof OrderBy)[keyof typeof OrderBy] | (string & {});

export const orderBySchema: EnumSchema<OrderBy> = s.enumOf<OrderBy>(OrderBy);
