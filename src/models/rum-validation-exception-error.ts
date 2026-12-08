import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RumValidationExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rumValidationExceptionErrorSchema: Schema<RumValidationExceptionError> =
  s.object<RumValidationExceptionError>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
