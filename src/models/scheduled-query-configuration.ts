import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scheduleConfigurationSchema, type ScheduleConfiguration } from "./schedule-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type ScheduledQueryConfiguration = {
  /**
   * The CloudWatch Logs query to execute on each scheduled run. Length constraints: maximum of
   * 10,000 characters.
   */
  queryString: string;
  /**
   * The log groups to query. Each entry can be a log group name or ARN. Use the ARN form when
   * querying log groups in a different account (for example, when running cross-account queries
   * from a monitoring account). The list must contain between 1 and 50 entries.
   */
  logGroupIdentifiers?: string[];
  /**
   * The Amazon Resource Name (ARN) of the CloudWatch Logs scheduled query that the alarm uses. This
   * field is populated in DescribeAlarms responses.
   */
  queryArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that CloudWatch assumes when executing the
   * scheduled query against the configured log groups.
   */
  scheduledQueryRoleArn: string;
  scheduleConfiguration: ScheduleConfiguration;
  /**
   * The expression that defines how to aggregate query results into one or more scalar values for
   * alarm evaluation. For example, count(*) or avg(latency) by host | sort desc. Length
   * constraints: minimum 1 character, maximum 2048 characters.
   */
  aggregationExpression: string;
  /** A list of key-value pairs to associate with the underlying scheduled query resource. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledQueryConfigurationSchema: Schema<ScheduledQueryConfiguration> =
  s.object<ScheduledQueryConfiguration>(
    {
      queryString: s.string(),
      logGroupIdentifiers: s.optional(s.array(s.string())),
      queryArn: s.optional(s.string()),
      scheduledQueryRoleArn: s.string(),
      scheduleConfiguration: scheduleConfigurationSchema,
      aggregationExpression: s.string(),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        queryString: "QueryString",
        logGroupIdentifiers: "LogGroupIdentifiers",
        queryArn: "QueryARN",
        scheduledQueryRoleArn: "ScheduledQueryRoleARN",
        scheduleConfiguration: "ScheduleConfiguration",
        aggregationExpression: "AggregationExpression",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
