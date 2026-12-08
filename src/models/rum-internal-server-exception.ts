import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RumInternalServerException = {
  message: string;
  /** The value of a parameter in the request caused an error. */
  retryAfterSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rumInternalServerExceptionSchema: Schema<RumInternalServerException> =
  s.object<RumInternalServerException>(
    {
      message: s.string(),
      retryAfterSeconds: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
