import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationSignalsAccessDeniedExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSignalsAccessDeniedExceptionErrorSchema: Schema<ApplicationSignalsAccessDeniedExceptionError> =
  s.object<ApplicationSignalsAccessDeniedExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
