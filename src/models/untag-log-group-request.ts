import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UntagLogGroupRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** The tag keys. The corresponding tags are removed from the log group. */
  tags: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const untagLogGroupRequestSchema: Schema<UntagLogGroupRequest> = s.object<UntagLogGroupRequest>(
  {
    logGroupName: s.string(),
    tags: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
