import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateExportTaskRequest = {
  /** The name of the export task. */
  taskName?: string;
  /** The name of the log group. */
  logGroupName: string;
  /**
   * Export only log streams that match the provided prefix. If you don't specify a value, no prefix
   * filter is applied.
   */
  logStreamNamePrefix?: string;
  /**
   * The start time of the range for the request, expressed as the number of milliseconds after Jan
   * 1, 1970 00:00:00 UTC. Events with a timestamp earlier than this time are not exported.
   */
  from: number;
  /**
   * The end time of the range for the request, expressed as the number of milliseconds after Jan 1,
   * 1970 00:00:00 UTC. Events with a timestamp later than this time are not exported. You must
   * specify a time that is not earlier than when this log group was created.
   */
  to: number;
  /**
   * The name of S3 bucket for the exported log data. The bucket must be in the same Amazon Web
   * Services Region.
   */
  destination: string;
  /**
   * The prefix used as the start of the key for every object exported. If you don't specify a
   * value, the default is exportedlogs. The length of this parameter must comply with the S3 object
   * key name length limits. The object key name is a sequence of Unicode characters with UTF-8
   * encoding, and can be up to 1,024 bytes.
   */
  destinationPrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createExportTaskRequestSchema: Schema<CreateExportTaskRequest> =
  s.object<CreateExportTaskRequest>(
    {
      taskName: s.optional(s.string()),
      logGroupName: s.string(),
      logStreamNamePrefix: s.optional(s.string()),
      from: s.int(),
      to: s.int(),
      destination: s.string(),
      destinationPrefix: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
