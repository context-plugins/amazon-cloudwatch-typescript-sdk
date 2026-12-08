import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InternetmonitorThrottlingExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internetmonitorThrottlingExceptionErrorSchema: Schema<InternetmonitorThrottlingExceptionError> =
  s.object<InternetmonitorThrottlingExceptionError>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
