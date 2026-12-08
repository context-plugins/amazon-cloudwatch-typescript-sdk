import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SyntheticsServiceQuotaExceededExceptionError = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const syntheticsServiceQuotaExceededExceptionErrorSchema: Schema<SyntheticsServiceQuotaExceededExceptionError> =
  s.object<SyntheticsServiceQuotaExceededExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
