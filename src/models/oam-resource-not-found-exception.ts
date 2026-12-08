import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OamResourceNotFoundException = {
  message?: string;
  /** The name of the exception. */
  amznErrorType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oamResourceNotFoundExceptionSchema: Schema<OamResourceNotFoundException> =
  s.object<OamResourceNotFoundException>(
    {
      message: s.optional(s.string()),
      amznErrorType: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
