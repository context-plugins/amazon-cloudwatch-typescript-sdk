import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsLogGroupRequest = {
  /** The name of the log group. */
  logGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsLogGroupRequestSchema: Schema<ListTagsLogGroupRequest> =
  s.object<ListTagsLogGroupRequest>(
    {
      logGroupName: s.string(),
    },
    { additionalProperties: s.json() },
  );
