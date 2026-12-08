import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the query language to use for this query. The options are Logs Insights QL, OpenSearch
 * PPL, and OpenSearch SQL. For more information about the query languages that CloudWatch Logs
 * supports, see Supported query languages.
 */
export const QueryLanguagePutQueryDefinitionRequest = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguagePutQueryDefinitionRequest =
  | (typeof QueryLanguagePutQueryDefinitionRequest)[keyof typeof QueryLanguagePutQueryDefinitionRequest]
  | (string & {});

export const queryLanguagePutQueryDefinitionRequestSchema: EnumSchema<QueryLanguagePutQueryDefinitionRequest> =
  s.enumOf<QueryLanguagePutQueryDefinitionRequest>(QueryLanguagePutQueryDefinitionRequest);
