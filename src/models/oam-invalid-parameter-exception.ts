import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OamInvalidParameterException = {
  message?: string;
  /** The name of the exception. */
  amznErrorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oamInvalidParameterExceptionSchema: Schema<OamInvalidParameterException> =
  s.object<OamInvalidParameterException>(
    {
      message: s.optional(s.string()),
      amznErrorType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
