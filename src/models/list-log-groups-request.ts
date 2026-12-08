import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataSourceFilterSchema, type DataSourceFilter } from "./data-source-filter.js";
import {
  logGroupClassListLogGroupsRequestSchema,
  type LogGroupClassListLogGroupsRequest,
} from "./log-group-class-list-log-groups-request.js";
import { tagFilterSchema, type TagFilter } from "./tag-filter.js";

export type ListLogGroupsRequest = {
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
   * Use this parameter to limit the results to only those log groups in the specified log group
   * class. If you omit this parameter, log groups of all classes can be returned.
   */
  logGroupClass?: LogGroupClassListLogGroupsRequest;
  /**
   * If you are using a monitoring account, set this to true to have the operation return log groups
   * in the accounts listed in accountIdentifiers. If this parameter is set to true and
   * accountIdentifiers contains a null value, the operation returns all log groups in the
   * monitoring account and all log groups in all source accounts that are linked to the monitoring
   * account. The default for this parameter is false.
   */
  includeLinkedAccounts?: boolean;
  /**
   * When includeLinkedAccounts is set to true, use this parameter to specify the list of accounts
   * to search. You can specify as many as 20 account IDs in the array.
   */
  accountIdentifiers?: string[];
  nextToken?: string;
  /**
   * The maximum number of log groups to return. If you omit this parameter, the default is up to 50
   * log groups.
   */
  limit?: number;
  /**
   * An array of data source filters to filter log groups by their associated data sources. You can
   * filter by data source name, type, or both. Multiple filters within the same dimension are
   * combined with OR logic, while filters across different dimensions are combined with AND logic.
   */
  dataSources?: DataSourceFilter[];
  /**
   * An array of field index names to filter log groups that have specific field indexes. Only log
   * groups containing all specified field indexes are returned. You can specify 1 to 20 field index
   * names, each with 1 to 512 characters.
   */
  fieldIndexNames?: string[];
  /**
   * An array of tag filters to return only log groups that have specific tags. Multiple filters are
   * combined with AND logic.
   */
  logGroupTags?: TagFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogGroupsRequestSchema: Schema<ListLogGroupsRequest> = s.object<ListLogGroupsRequest>(
  {
    logGroupNamePattern: s.optional(s.string()),
    logGroupClass: s.optional(s.lazy(() => logGroupClassListLogGroupsRequestSchema)),
    includeLinkedAccounts: s.optional(s.boolean()),
    accountIdentifiers: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
    limit: s.optional(s.int()),
    dataSources: s.optional(s.array(s.lazy(() => dataSourceFilterSchema))),
    fieldIndexNames: s.optional(s.array(s.string())),
    logGroupTags: s.optional(s.array(s.lazy(() => tagFilterSchema))),
  },
  { additionalProperties: s.json() },
);
