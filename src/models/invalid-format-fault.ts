import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidFormatFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidFormatFaultSchema: Schema<InvalidFormatFault> = s.object<InvalidFormatFault>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
