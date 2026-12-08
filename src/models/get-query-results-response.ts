import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryLanguageSchema, type QueryLanguage } from "./query-language.js";
import { queryStatisticsSchema, type QueryStatistics } from "./query-statistics.js";
import { resultFieldSchema, type ResultField } from "./result-field.js";
import {
  statusGetQueryResultsResponseSchema,
  type StatusGetQueryResultsResponse,
} from "./status-get-query-results-response.js";

export type GetQueryResultsResponse = {
  /**
   * The query language used for this query. For more information about the query languages that
   * CloudWatch Logs supports, see Supported query languages.
   */
  queryLanguage?: QueryLanguage;
  /**
   * The log events that matched the query criteria during the most recent time it ran. The results
   * value is an array of arrays. Each log event is one object in the top-level array. Each of these
   * log event objects is an array of field/value pairs.
   */
  results?: ResultField[][];
  statistics?: QueryStatistics;
  /**
   * The status of the most recent running of the query. Possible values are Cancelled, Complete,
   * Failed, Running, Scheduled, Timeout, and Unknown. Queries time out after 60 minutes of runtime.
   * To avoid having your queries time out, reduce the time range being searched or partition your
   * query into a number of queries.
   */
  status?: StatusGetQueryResultsResponse;
  /**
   * If you associated an KMS key with the CloudWatch Logs Insights query results in this account,
   * this field displays the ARN of the key that's used to encrypt the query results when StartQuery
   * stores them.
   */
  encryptionKey?: string;
  /**
   * If there are more log events remaining in the results, the response includes a nextToken. You
   * can use this token in a subsequent GetQueryResults request to get the next set of results. You
   * can retrieve up to 100,000 log event results from a query by paginating with this token. This
   * is only supported for Logs Insights QL and is currently not supported for PPL and SQL query
   * languages.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getQueryResultsResponseSchema: Schema<GetQueryResultsResponse> =
  s.object<GetQueryResultsResponse>(
    {
      queryLanguage: s.optional(s.lazy(() => queryLanguageSchema)),
      results: s.optional(s.array(s.array(s.lazy(() => resultFieldSchema)))),
      statistics: s.optional(s.lazy(() => queryStatisticsSchema)),
      status: s.optional(s.lazy(() => statusGetQueryResultsResponseSchema)),
      encryptionKey: s.optional(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
