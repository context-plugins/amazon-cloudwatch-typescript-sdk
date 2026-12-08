import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import {
  queryLanguageAmazonCloudWatchScheduledQueryApiSchema,
  type QueryLanguageAmazonCloudWatchScheduledQueryApi,
} from "./query-language-amazon-cloud-watch-scheduled-query-api.js";
import {
  stateAmazonCloudWatchScheduledQueryApiSchema,
  type StateAmazonCloudWatchScheduledQueryApi,
} from "./state-amazon-cloud-watch-scheduled-query-api.js";

export type CreateScheduledQueryRequest = {
  /**
   * The name of the scheduled query. The name must be unique within your account and region. Length
   * must be between 1 and 300 characters.
   */
  name: string;
  /**
   * An optional description for the scheduled query to help identify its purpose and functionality.
   */
  description?: string;
  /** The query language to use for the scheduled query. Valid values are CWLI, PPL, and SQL. */
  queryLanguage: QueryLanguageAmazonCloudWatchScheduledQueryApi;
  /**
   * The query string to execute. This is the same query syntax used in CloudWatch Logs Insights.
   * Maximum length is 10,000 characters.
   */
  queryString: string;
  /**
   * An array of log group names or ARNs to query. You can specify between 1 and 50 log groups. Log
   * groups can be identified by name or full ARN.
   */
  logGroupIdentifiers?: string[];
  /**
   * A cron expression that defines when the scheduled query runs. The expression uses standard cron
   * syntax and supports minute-level precision. Maximum length is 256 characters.
   */
  scheduleExpression: string;
  /**
   * The timezone for evaluating the schedule expression. This determines when the scheduled query
   * executes relative to the specified timezone.
   */
  timezone?: string;
  /**
   * The time offset in seconds that defines the lookback period for the query. This determines how
   * far back in time the query searches from the execution time.
   */
  startTimeOffset?: number;
  /**
   * The time offset in seconds that defines the end of the lookback period for the query. Together
   * with startTimeOffset, this determines the time window relative to the execution time over which
   * the query runs.
   */
  endTimeOffset?: number;
  destinationConfiguration?: DestinationConfiguration;
  /**
   * The start time for the scheduled query in Unix epoch format. The query will not execute before
   * this time.
   */
  scheduleStartTime?: number;
  /**
   * The end time for the scheduled query in Unix epoch format. The query will stop executing after
   * this time.
   */
  scheduleEndTime?: number;
  /**
   * The ARN of the IAM role that grants permissions to execute the query and deliver results to the
   * specified destination. The role must have permissions to read from the specified log groups and
   * write to the destination.
   */
  executionRoleArn: string;
  /**
   * The initial state of the scheduled query. Valid values are ENABLED and DISABLED. Default is
   * ENABLED.
   */
  state?: StateAmazonCloudWatchScheduledQueryApi;
  /**
   * Key-value pairs to associate with the scheduled query for resource management and cost
   * allocation.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createScheduledQueryRequestSchema: Schema<CreateScheduledQueryRequest> =
  s.object<CreateScheduledQueryRequest>(
    {
      name: s.string(),
      description: s.optional(s.string()),
      queryLanguage: queryLanguageAmazonCloudWatchScheduledQueryApiSchema,
      queryString: s.string(),
      logGroupIdentifiers: s.optional(s.array(s.string())),
      scheduleExpression: s.string(),
      timezone: s.optional(s.string()),
      startTimeOffset: s.optional(s.int()),
      endTimeOffset: s.optional(s.int()),
      destinationConfiguration: s.optional(s.lazy(() => destinationConfigurationSchema)),
      scheduleStartTime: s.optional(s.int()),
      scheduleEndTime: s.optional(s.int()),
      executionRoleArn: s.string(),
      state: s.optional(s.lazy(() => stateAmazonCloudWatchScheduledQueryApiSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
