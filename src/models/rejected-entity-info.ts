import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorTypeSchema, type ErrorType } from "./error-type.js";

export type RejectedEntityInfo = {
  /** The type of error that caused the rejection of the entity when calling PutLogEvents. */
  errorType: ErrorType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectedEntityInfoSchema: Schema<RejectedEntityInfo> = s.object<RejectedEntityInfo>(
  {
    errorType: errorTypeSchema,
  },
  { additionalProperties: s.json() },
);
