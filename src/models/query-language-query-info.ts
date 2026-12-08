import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The query language used for this query. For more information about the query languages that
 * CloudWatch Logs supports, see Supported query languages.
 */
export const QueryLanguageQueryInfo = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguageQueryInfo =
  | (typeof QueryLanguageQueryInfo)[keyof typeof QueryLanguageQueryInfo]
  | (string & {});

export const queryLanguageQueryInfoSchema: EnumSchema<QueryLanguageQueryInfo> =
  s.enumOf<QueryLanguageQueryInfo>(QueryLanguageQueryInfo);
