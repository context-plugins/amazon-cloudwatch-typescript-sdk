import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteQueryDefinitionRequest = {
  /**
   * The ID of the query definition that you want to delete. You can use DescribeQueryDefinitions to
   * retrieve the IDs of your saved query definitions.
   */
  queryDefinitionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteQueryDefinitionRequestSchema: Schema<DeleteQueryDefinitionRequest> =
  s.object<DeleteQueryDefinitionRequest>(
    {
      queryDefinitionId: s.string(),
    },
    { additionalProperties: s.json() },
  );
