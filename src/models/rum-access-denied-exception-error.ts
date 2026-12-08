import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RumAccessDeniedExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rumAccessDeniedExceptionErrorSchema: Schema<RumAccessDeniedExceptionError> =
  s.object<RumAccessDeniedExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
