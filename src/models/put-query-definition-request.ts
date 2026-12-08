import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  queryLanguagePutQueryDefinitionRequestSchema,
  type QueryLanguagePutQueryDefinitionRequest,
} from "./query-language-put-query-definition-request.js";
import { queryParameterSchema, type QueryParameter } from "./query-parameter.js";

export type PutQueryDefinitionRequest = {
  /**
   * Specify the query language to use for this query. The options are Logs Insights QL, OpenSearch
   * PPL, and OpenSearch SQL. For more information about the query languages that CloudWatch Logs
   * supports, see Supported query languages.
   */
  queryLanguage?: QueryLanguagePutQueryDefinitionRequest;
  /**
   * A name for the query definition. If you are saving numerous query definitions, we recommend
   * that you name them. This way, you can find the ones you want by using the first part of the
   * name as a filter in the queryDefinitionNamePrefix parameter of DescribeQueryDefinitions.
   */
  name: string;
  /**
   * If you are updating a query definition, use this parameter to specify the ID of the query
   * definition that you want to update. You can use DescribeQueryDefinitions to retrieve the IDs of
   * your saved query definitions. If you are creating a query definition, do not specify this
   * parameter. CloudWatch generates a unique ID for the new query definition and include it in the
   * response to this operation.
   */
  queryDefinitionId?: string;
  /**
   * Use this parameter to include specific log groups as part of your query definition. If your
   * query uses the OpenSearch Service query language, you specify the log group names inside the
   * querystring instead of here. If you are updating an existing query definition for the Logs
   * Insights QL or OpenSearch Service PPL and you omit this parameter, then the updated definition
   * will contain no log groups.
   */
  logGroupNames?: string[];
  /**
   * The query string to use for this definition. For more information, see CloudWatch Logs Insights
   * Query Syntax.
   */
  queryString: string;
  /**
   * Used as an idempotency token, to avoid returning an exception if the service receives the same
   * request twice because of a network error.
   */
  clientToken?: string;
  /**
   * Use this parameter to include specific query parameters as part of your query definition. Query
   * parameters are supported only for Logs Insights QL queries. Query parameters allow you to use
   * placeholder variables in your query string that are substituted with values at execution time.
   * Use the {{parameterName}} syntax in your query string to reference a parameter.
   */
  parameters?: QueryParameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putQueryDefinitionRequestSchema: Schema<PutQueryDefinitionRequest> =
  s.object<PutQueryDefinitionRequest>(
    {
      queryLanguage: s.optional(s.lazy(() => queryLanguagePutQueryDefinitionRequestSchema)),
      name: s.string(),
      queryDefinitionId: s.optional(s.string()),
      logGroupNames: s.optional(s.array(s.string())),
      queryString: s.string(),
      clientToken: s.optional(s.string()),
      parameters: s.optional(s.array(s.lazy(() => queryParameterSchema))),
    },
    { additionalProperties: s.json() },
  );
