import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceFilterSchema, type DataSourceFilter } from "./data-source-filter.js";
import { groupBySchema, type GroupBy } from "./group-by.js";
import {
  logGroupClassAmazonCloudWatchOperationsApiSchema,
  type LogGroupClassAmazonCloudWatchOperationsApi,
} from "./log-group-class-amazon-cloud-watch-operations-api.js";

export type ListAggregateLogGroupSummariesRequest = {
  /**
   * When includeLinkedAccounts is set to true, use this parameter to specify the list of accounts
   * to search. You can specify as many as 20 account IDs in the array.
   */
  accountIdentifiers?: string[];
  /**
   * If you are using a monitoring account, set this to true to have the operation return log groups
   * in the accounts listed in accountIdentifiers. If this parameter is set to true and
   * accountIdentifiers contains a null value, the operation returns all log groups in the
   * monitoring account and all log groups in all source accounts that are linked to the monitoring
   * account. The default for this parameter is false.
   */
  includeLinkedAccounts?: boolean;
  /** Filters the results by log group class to include only log groups of the specified class. */
  logGroupClass?: LogGroupClassAmazonCloudWatchOperationsApi;
  /**
   * Use this parameter to limit the returned log groups to only those with names that match the
   * pattern that you specify. This parameter is a regular expression that can match prefixes and
   * substrings, and supports wildcard matching and matching multiple patterns, as in the following
   * examples. Use ^ to match log group names by prefix. For a substring match, specify the string
   * to match. All matches are case sensitive To match multiple patterns, separate them with a | as
   * in the example ^/aws/lambda|discovery You can specify as many as five different regular
   * expression patterns in this field, each of
   */
  logGroupNamePattern?: string;
  /**
   * Filters the results by data source characteristics to include only log groups associated with
   * the specified data sources.
   */
  dataSources?: DataSourceFilter[];
  /** Specifies how to group the log groups in the summary. */
  groupBy: GroupBy;
  nextToken?: string;
  /**
   * The maximum number of aggregated summaries to return. If you omit this parameter, the default
   * is up to 50 aggregated summaries.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAggregateLogGroupSummariesRequestSchema: Schema<ListAggregateLogGroupSummariesRequest> =
  s.object<ListAggregateLogGroupSummariesRequest>(
    {
      accountIdentifiers: s.optional(s.array(s.string())),
      includeLinkedAccounts: s.optional(s.boolean()),
      logGroupClass: s.optional(s.lazy(() => logGroupClassAmazonCloudWatchOperationsApiSchema)),
      logGroupNamePattern: s.optional(s.string()),
      dataSources: s.optional(s.array(s.lazy(() => dataSourceFilterSchema))),
      groupBy: groupBySchema,
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
