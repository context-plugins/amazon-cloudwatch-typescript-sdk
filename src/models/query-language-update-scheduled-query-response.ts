import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The query language of the updated scheduled query. */
export const QueryLanguageUpdateScheduledQueryResponse = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguageUpdateScheduledQueryResponse =
  | (typeof QueryLanguageUpdateScheduledQueryResponse)[keyof typeof QueryLanguageUpdateScheduledQueryResponse]
  | (string & {});

export const queryLanguageUpdateScheduledQueryResponseSchema: EnumSchema<QueryLanguageUpdateScheduledQueryResponse> =
  s.enumOf<QueryLanguageUpdateScheduledQueryResponse>(QueryLanguageUpdateScheduledQueryResponse);
