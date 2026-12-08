import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidParameterValueException = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidParameterValueExceptionSchema: Schema<InvalidParameterValueException> =
  s.object<InvalidParameterValueException>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
