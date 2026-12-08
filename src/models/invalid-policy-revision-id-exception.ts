import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidPolicyRevisionIdException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidPolicyRevisionIdExceptionSchema: Schema<InvalidPolicyRevisionIdException> =
  s.object<InvalidPolicyRevisionIdException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
