import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LiveTailSessionMetadata = {
  /**
   * If this is true, then more than 500 log events matched the request for this update, and the
   * sessionResults includes a sample of 500 of those events. If this is false, then 500 or fewer
   * log events matched the request for this update, so no sampling was necessary. In this case, the
   * sessionResults array includes all log events that matched your request during this time.
   */
  sampled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveTailSessionMetadataSchema: Schema<LiveTailSessionMetadata> =
  s.object<LiveTailSessionMetadata>(
    {
      sampled: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
