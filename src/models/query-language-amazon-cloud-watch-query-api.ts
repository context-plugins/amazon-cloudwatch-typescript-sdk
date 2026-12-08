import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Limits the returned queries to only the queries that use the specified query language. */
export const QueryLanguageAmazonCloudWatchQueryApi = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguageAmazonCloudWatchQueryApi =
  | (typeof QueryLanguageAmazonCloudWatchQueryApi)[keyof typeof QueryLanguageAmazonCloudWatchQueryApi]
  | (string & {});

export const queryLanguageAmazonCloudWatchQueryApiSchema: EnumSchema<QueryLanguageAmazonCloudWatchQueryApi> =
  s.enumOf<QueryLanguageAmazonCloudWatchQueryApi>(QueryLanguageAmazonCloudWatchQueryApi);
