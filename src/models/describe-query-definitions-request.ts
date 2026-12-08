import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryLanguageSchema, type QueryLanguage } from "./query-language.js";

export type DescribeQueryDefinitionsRequest = {
  /**
   * The query language used for this query. For more information about the query languages that
   * CloudWatch Logs supports, see Supported query languages.
   */
  queryLanguage?: QueryLanguage;
  /**
   * Use this parameter to filter your results to only the query definitions that have names that
   * start with the prefix you specify.
   */
  queryDefinitionNamePrefix?: string;
  /** Limits the number of returned query definitions to the specified number. */
  maxResults?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeQueryDefinitionsRequestSchema: Schema<DescribeQueryDefinitionsRequest> =
  s.object<DescribeQueryDefinitionsRequest>(
    {
      queryLanguage: s.optional(s.lazy(() => queryLanguageSchema)),
      queryDefinitionNamePrefix: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
