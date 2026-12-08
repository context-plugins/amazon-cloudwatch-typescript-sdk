import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogStream = {
  /** The name of the log stream. */
  logStreamName?: string;
  /**
   * The creation time of the stream, expressed as the number of milliseconds after Jan 1, 1970
   * 00:00:00 UTC.
   */
  creationTime?: number;
  /**
   * The time of the first event, expressed as the number of milliseconds after Jan 1, 1970 00:00:00
   * UTC.
   */
  firstEventTimestamp?: number;
  /**
   * The time of the most recent log event in the log stream in CloudWatch Logs. This number is
   * expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC. The lastEventTime value
   * updates on an eventual consistency basis. It typically updates in less than an hour from
   * ingestion, but in rare situations might take longer.
   */
  lastEventTimestamp?: number;
  /**
   * The ingestion time, expressed as the number of milliseconds after Jan 1, 1970 00:00:00 UTC The
   * lastIngestionTime value updates on an eventual consistency basis. It typically updates in less
   * than an hour after ingestion, but in rare situations might take longer.
   */
  lastIngestionTime?: number;
  /**
   * The sequence token. The sequence token is now ignored in PutLogEvents actions. PutLogEvents
   * actions are always accepted regardless of receiving an invalid sequence token. You don't need
   * to obtain uploadSequenceToken to use a PutLogEvents action.
   */
  uploadSequenceToken?: string;
  /** The Amazon Resource Name (ARN) of the log stream. */
  arn?: string;
  /**
   * The number of bytes stored. Important: As of June 17, 2019, this parameter is no longer
   * supported for log streams, and is always reported as zero. This change applies only to log
   * streams. The storedBytes parameter for log groups is not affected.
   */
  storedBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logStreamSchema: Schema<LogStream> = s.object<LogStream>(
  {
    logStreamName: s.optional(s.string()),
    creationTime: s.optional(s.int()),
    firstEventTimestamp: s.optional(s.int()),
    lastEventTimestamp: s.optional(s.int()),
    lastIngestionTime: s.optional(s.int()),
    uploadSequenceToken: s.optional(s.string()),
    arn: s.optional(s.string()),
    storedBytes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
