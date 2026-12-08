import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  logGroupClassDescribeLogGroupsRequestSchema,
  type LogGroupClassDescribeLogGroupsRequest,
} from "./log-group-class-describe-log-groups-request.js";

export type DescribeLogGroupsRequest = {
  /**
   * When includeLinkedAccounts is set to true, use this parameter to specify the list of accounts
   * to search. You can specify as many as 20 account IDs in the array.
   */
  accountIdentifiers?: string[];
  /**
   * The prefix to match. logGroupNamePrefix and logGroupNamePattern are mutually exclusive. Only
   * one of these parameters can be passed.
   */
  logGroupNamePrefix?: string;
  /**
   * If you specify a string for this parameter, the operation returns only log groups that have
   * names that match the string based on a case-sensitive substring search. For example, if you
   * specify DataLogs, log groups named DataLogs, aws/DataLogs, and GroupDataLogs would match, but
   * datalogs, Data/log/s and Groupdata would not match. If you specify logGroupNamePattern in your
   * request, then only arn, creationTime, and logGroupName are included in the response.
   * logGroupNamePattern and logGroupNamePrefix are mutually exclusive. Only one of these parameters
   * can be passed.
   */
  logGroupNamePattern?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of items returned. If you don't specify a value, the default is up to 50
   * items.
   */
  limit?: number;
  /**
   * If you are using a monitoring account, set this to true to have the operation return log groups
   * in the accounts listed in accountIdentifiers. If this parameter is set to true and
   * accountIdentifiers contains a null value, the operation returns all log groups in the
   * monitoring account and all log groups in all source accounts that are linked to the monitoring
   * account. The default for this parameter is false.
   */
  includeLinkedAccounts?: boolean;
  /**
   * Use this parameter to limit the results to only those log groups in the specified log group
   * class. If you omit this parameter, log groups of all classes can be returned. If you specify
   * either INFREQUENT_ACCESS or ESSENTIALS, the results include log groups in both the Infrequent
   * Access and Essentials log classes. Specifies the log group class for this log group. There are
   * four classes: The Standard log class supports all CloudWatch Logs features. The Infrequent
   * Access log class supports a subset of CloudWatch Logs features and incurs lower costs. The
   * Essentials log class supports a subset of Cl
   */
  logGroupClass?: LogGroupClassDescribeLogGroupsRequest;
  /**
   * Use this array to filter the list of log groups returned. If you specify this parameter, the
   * only other filter that you can choose to specify is includeLinkedAccounts. If you are using
   * this operation in a monitoring account, you can specify the ARNs of log groups in source
   * accounts and in the monitoring account itself. If you are using this operation in an account
   * that is not a cross-account monitoring account, you can specify only log group names in the
   * same account as the operation.
   */
  logGroupIdentifiers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLogGroupsRequestSchema: Schema<DescribeLogGroupsRequest> =
  s.object<DescribeLogGroupsRequest>(
    {
      accountIdentifiers: s.optional(s.array(s.string())),
      logGroupNamePrefix: s.optional(s.string()),
      logGroupNamePattern: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      includeLinkedAccounts: s.optional(s.boolean()),
      logGroupClass: s.optional(s.lazy(() => logGroupClassDescribeLogGroupsRequestSchema)),
      logGroupIdentifiers: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
