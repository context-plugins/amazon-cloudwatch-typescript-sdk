import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RumResourceNotFoundExceptionError = {
  message: string;
  /** The name of the resource that is associated with the error. */
  resourceName: string;
  /** The type of the resource that is associated with the error. */
  resourceType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rumResourceNotFoundExceptionErrorSchema: Schema<RumResourceNotFoundExceptionError> =
  s.object<RumResourceNotFoundExceptionError>(
    {
      message: s.string(),
      resourceName: s.string(),
      resourceType: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
