import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryDefinitionSchema, type QueryDefinition } from "./query-definition.js";

export type DescribeQueryDefinitionsResponse = {
  /** The list of query definitions that match your request. */
  queryDefinitions?: QueryDefinition[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQueryDefinitionsResponseSchema: Schema<DescribeQueryDefinitionsResponse> =
  s.object<DescribeQueryDefinitionsResponse>(
    {
      queryDefinitions: s.optional(s.array(s.lazy(() => queryDefinitionSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
