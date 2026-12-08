import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The query language to use for the scheduled query. Valid values are CWLI, PPL, and SQL. */
export const QueryLanguageAmazonCloudWatchScheduledQueryApi = {
  Cwli: "CWLI",
  Sql: "SQL",
  Ppl: "PPL",
} as const;
export type QueryLanguageAmazonCloudWatchScheduledQueryApi =
  | (typeof QueryLanguageAmazonCloudWatchScheduledQueryApi)[keyof typeof QueryLanguageAmazonCloudWatchScheduledQueryApi]
  | (string & {});

export const queryLanguageAmazonCloudWatchScheduledQueryApiSchema: EnumSchema<QueryLanguageAmazonCloudWatchScheduledQueryApi> =
  s.enumOf<QueryLanguageAmazonCloudWatchScheduledQueryApi>(QueryLanguageAmazonCloudWatchScheduledQueryApi);
