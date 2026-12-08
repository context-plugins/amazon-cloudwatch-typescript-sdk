import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RumAccessDeniedException = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rumAccessDeniedExceptionSchema: Schema<RumAccessDeniedException> =
  s.object<RumAccessDeniedException>(
    {
      message: s.string(),
    },
    { additionalProperties: s.json() },
  );
