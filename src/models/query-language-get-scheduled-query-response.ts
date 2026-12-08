import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The query language used by the scheduled query. */
export const QueryLanguageGetScheduledQueryResponse = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguageGetScheduledQueryResponse =
  | (typeof QueryLanguageGetScheduledQueryResponse)[keyof typeof QueryLanguageGetScheduledQueryResponse]
  | (string & {});

export const queryLanguageGetScheduledQueryResponseSchema: EnumSchema<QueryLanguageGetScheduledQueryResponse> =
  s.enumOf<QueryLanguageGetScheduledQueryResponse>(QueryLanguageGetScheduledQueryResponse);
