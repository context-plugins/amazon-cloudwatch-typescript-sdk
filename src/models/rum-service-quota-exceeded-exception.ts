import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RumServiceQuotaExceededException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rumServiceQuotaExceededExceptionSchema: Schema<RumServiceQuotaExceededException> =
  s.object<RumServiceQuotaExceededException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
