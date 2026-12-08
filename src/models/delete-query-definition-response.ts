import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteQueryDefinitionResponse = {
  /**
   * A value of TRUE indicates that the operation succeeded. FALSE indicates that the operation
   * failed.
   */
  success?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteQueryDefinitionResponseSchema: Schema<DeleteQueryDefinitionResponse> =
  s.object<DeleteQueryDefinitionResponse>(
    {
      success: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );
