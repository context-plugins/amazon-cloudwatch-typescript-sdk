import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the query language to use for this query. The options are Logs Insights QL, OpenSearch
 * PPL, and OpenSearch SQL. For more information about the query languages that CloudWatch Logs
 * supports, see Supported query languages.
 */
export const QueryLanguageStartQueryRequest = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguageStartQueryRequest =
  | (typeof QueryLanguageStartQueryRequest)[keyof typeof QueryLanguageStartQueryRequest]
  | (string & {});

export const queryLanguageStartQueryRequestSchema: EnumSchema<QueryLanguageStartQueryRequest> =
  s.enumOf<QueryLanguageStartQueryRequest>(QueryLanguageStartQueryRequest);
