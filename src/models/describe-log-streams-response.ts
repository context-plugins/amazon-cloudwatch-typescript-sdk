import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logStreamSchema, type LogStream } from "./log-stream.js";

export type DescribeLogStreamsResponse = {
  /** The log streams. */
  logStreams?: LogStream[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLogStreamsResponseSchema: Schema<DescribeLogStreamsResponse> =
  s.object<DescribeLogStreamsResponse>(
    {
      logStreams: s.optional(s.array(s.lazy(() => logStreamSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
