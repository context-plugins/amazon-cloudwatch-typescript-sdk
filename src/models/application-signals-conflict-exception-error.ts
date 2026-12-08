import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplicationSignalsConflictExceptionError = {
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applicationSignalsConflictExceptionErrorSchema: Schema<ApplicationSignalsConflictExceptionError> =
  s.object<ApplicationSignalsConflictExceptionError>(
    {
      message: s.string(),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
