import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RetryConfigInput = {
  /** The maximum number of retries. The value must be less than or equal to 2. */
  maxRetries: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const retryConfigInputSchema: Schema<RetryConfigInput> = s.object<RetryConfigInput>(
  {
    maxRetries: s.int(),
    _keysMap: {
      maxRetries: "MaxRetries",
    },
  },
  { additionalProperties: s.json() },
);
