import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PartialFailure = {
  /** The specified rule that could not be deleted. */
  failureResource?: string;
  /** The type of error. */
  exceptionType?: string;
  /** The code of the error. */
  failureCode?: string;
  /** A description of the error. */
  failureDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const partialFailureSchema: Schema<PartialFailure> = s.object<PartialFailure>(
  {
    failureResource: s.optional(s.string()),
    exceptionType: s.optional(s.string()),
    failureCode: s.optional(s.string()),
    failureDescription: s.optional(s.string()),
    _keysMap: {
      failureResource: "FailureResource",
      exceptionType: "ExceptionType",
      failureCode: "FailureCode",
      failureDescription: "FailureDescription",
    },
  },
  { additionalProperties: s.json() },
);
