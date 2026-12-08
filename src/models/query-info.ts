import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { queryLanguageQueryInfoSchema, type QueryLanguageQueryInfo } from "./query-language-query-info.js";
import { statusQueryInfoSchema, type StatusQueryInfo } from "./status-query-info.js";

export type QueryInfo = {
  /**
   * The query language used for this query. For more information about the query languages that
   * CloudWatch Logs supports, see Supported query languages.
   */
  queryLanguage?: QueryLanguageQueryInfo;
  /** The unique ID number of this query. */
  queryId?: string;
  /** The query string used in this query. */
  queryString?: string;
  /**
   * The status of this query. Possible values are Cancelled, Complete, Failed, Running, Scheduled,
   * and Unknown.
   */
  status?: StatusQueryInfo;
  /** The date and time that this query was created. */
  createTime?: number;
  /** The name of the log group scanned by this query. */
  logGroupName?: string;
  /** The duration in milliseconds that the query took to execute. */
  queryDuration?: number;
  /**
   * The total number of bytes scanned by the query. This indicates the cost associated with the
   * query.
   */
  bytesScanned?: number;
  /** The ARN of the user who ran the query. */
  userIdentity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queryInfoSchema: Schema<QueryInfo> = s.object<QueryInfo>(
  {
    queryLanguage: s.optional(s.lazy(() => queryLanguageQueryInfoSchema)),
    queryId: s.optional(s.string()),
    queryString: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusQueryInfoSchema)),
    createTime: s.optional(s.int()),
    logGroupName: s.optional(s.string()),
    queryDuration: s.optional(s.int()),
    bytesScanned: s.optional(s.float64()),
    userIdentity: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
