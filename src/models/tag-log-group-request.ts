import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TagLogGroupRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** The key-value pairs to use for the tags. */
  tags: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagLogGroupRequestSchema: Schema<TagLogGroupRequest> = s.object<TagLogGroupRequest>(
  {
    logGroupName: s.string(),
    tags: s.record(s.string(), s.string()),
  },
  { additionalProperties: s.json() },
);
