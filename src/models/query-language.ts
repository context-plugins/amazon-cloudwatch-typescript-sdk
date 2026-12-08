import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The query language used for this query. For more information about the query languages that
 * CloudWatch Logs supports, see Supported query languages.
 */
export const QueryLanguage = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguage = (typeof QueryLanguage)[keyof typeof QueryLanguage] | (string & {});

export const queryLanguageSchema: EnumSchema<QueryLanguage> = s.enumOf<QueryLanguage>(QueryLanguage);
