import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutQueryDefinitionResponse = {
  /** The ID of the query definition. */
  queryDefinitionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putQueryDefinitionResponseSchema: Schema<PutQueryDefinitionResponse> =
  s.object<PutQueryDefinitionResponse>(
    {
      queryDefinitionId: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
