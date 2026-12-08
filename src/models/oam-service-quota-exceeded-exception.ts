import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OamServiceQuotaExceededException = {
  message?: string;
  /** The name of the exception. */
  amznErrorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oamServiceQuotaExceededExceptionSchema: Schema<OamServiceQuotaExceededException> =
  s.object<OamServiceQuotaExceededException>(
    {
      message: s.optional(s.string()),
      amznErrorType: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
