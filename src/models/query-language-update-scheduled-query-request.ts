import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The updated query language for the scheduled query. */
export const QueryLanguageUpdateScheduledQueryRequest = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguageUpdateScheduledQueryRequest =
  | (typeof QueryLanguageUpdateScheduledQueryRequest)[keyof typeof QueryLanguageUpdateScheduledQueryRequest]
  | (string & {});

export const queryLanguageUpdateScheduledQueryRequestSchema: EnumSchema<QueryLanguageUpdateScheduledQueryRequest> =
  s.enumOf<QueryLanguageUpdateScheduledQueryRequest>(QueryLanguageUpdateScheduledQueryRequest);
