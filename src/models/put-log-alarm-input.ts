import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionConfigurationSchema, type ActionConfiguration } from "./action-configuration.js";
import {
  comparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApiSchema,
  type ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi,
} from "./comparison-operator-amazon-cloud-watch-amazon-cloudwatch-api-api.js";
import {
  scheduledQueryConfigurationSchema,
  type ScheduledQueryConfiguration,
} from "./scheduled-query-configuration.js";
import { tagSchema, type Tag } from "./tag.js";
import { warmUpConfigurationSchema, type WarmUpConfiguration } from "./warm-up-configuration.js";

export type PutLogAlarmInput = {
  /**
   * The name for the alarm. This name must be unique within the Amazon Web Services account and
   * Region.
   */
  alarmName: string;
  /** The description for the alarm. */
  alarmDescription?: string;
  scheduledQueryConfiguration: ScheduledQueryConfiguration;
  /**
   * The number of log lines from the most recent scheduled query execution to include in alarm
   * action notifications. Valid range is 0 through 50. The default is 0, which means no log lines
   * are included.
   */
  actionLogLineCount?: number;
  /**
   * The Amazon Resource Name (ARN) of an IAM role that CloudWatch assumes to retrieve log events
   * for inclusion in alarm action notifications. Required when ActionLogLineCount is greater than
   * 0.
   */
  actionLogLineRoleArn?: string;
  /**
   * Indicates whether actions should be executed during any changes to the alarm state. The default
   * is true.
   */
  actionsEnabled?: boolean;
  /**
   * The actions to execute when this alarm transitions to the OK state from any other state. Each
   * action is specified as an Amazon Resource Name (ARN). Valid Values: Amazon SNS actions:
   * arn:aws:sns:region:account-id:sns-topic-name Lambda actions: Invoke the latest version of a
   * Lambda function: arn:aws:lambda:region:account-id:function:function-name Invoke a specific
   * version of a Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:version-number Invoke a function by
   * using an alias Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:alias-name
   */
  okActions?: string[];
  /**
   * The actions to execute when this alarm transitions to the ALARM state from any other state.
   * Each action is specified as an Amazon Resource Name (ARN). Valid Values: Amazon SNS actions:
   * arn:aws:sns:region:account-id:sns-topic-name Lambda actions: Invoke the latest version of a
   * Lambda function: arn:aws:lambda:region:account-id:function:function-name Invoke a specific
   * version of a Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:version-number Invoke a function by
   * using an alias Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:alias-name Systems Man
   */
  alarmActions?: string[];
  /**
   * The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any
   * other state. Each action is specified as an Amazon Resource Name (ARN). Valid Values: Amazon
   * SNS actions: arn:aws:sns:region:account-id:sns-topic-name Lambda actions: Invoke the latest
   * version of a Lambda function: arn:aws:lambda:region:account-id:function:function-name Invoke a
   * specific version of a Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:version-number Invoke a function by
   * using an alias Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:alias-name
   */
  insufficientDataActions?: string[];
  /**
   * The number of most recent scheduled query results to evaluate against the threshold (the N in
   * M-of-N evaluation). Valid range is 1 through 100.
   */
  queryResultsToEvaluate: number;
  /**
   * The number of query results, out of the most recent QueryResultsToEvaluate results, that must
   * breach the threshold to trigger the alarm to transition to ALARM (the M in M-of-N evaluation).
   * Must be less than or equal to QueryResultsToEvaluate.
   */
  queryResultsToAlarm: number;
  /** The value to compare with the aggregated query result. */
  threshold: number;
  /**
   * The arithmetic operation to use when comparing the aggregated query result and the threshold.
   * The aggregated query result is used as the first operand. Valid values are
   * GreaterThanThreshold, GreaterThanOrEqualToThreshold, LessThanThreshold, and
   * LessThanOrEqualToThreshold.
   */
  comparisonOperator: ComparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApi;
  /**
   * Sets how this alarm is to handle missing data points. Valid values are breaching, notBreaching,
   * ignore, and missing. If this parameter is omitted, the default behavior of missing is used.
   */
  treatMissingData?: string;
  /**
   * A list of key-value pairs to associate with the alarm. You can use tags to categorize and
   * manage your alarms.
   */
  tags?: Tag[];
  warmUpConfiguration?: WarmUpConfiguration;
  actionConfiguration?: ActionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putLogAlarmInputSchema: Schema<PutLogAlarmInput> = s.object<PutLogAlarmInput>(
  {
    alarmName: s.string(),
    alarmDescription: s.optional(s.string()),
    scheduledQueryConfiguration: scheduledQueryConfigurationSchema,
    actionLogLineCount: s.optional(s.int()),
    actionLogLineRoleArn: s.optional(s.string()),
    actionsEnabled: s.optional(s.boolean()),
    okActions: s.optional(s.array(s.string())),
    alarmActions: s.optional(s.array(s.string())),
    insufficientDataActions: s.optional(s.array(s.string())),
    queryResultsToEvaluate: s.int(),
    queryResultsToAlarm: s.int(),
    threshold: s.float64(),
    comparisonOperator: comparisonOperatorAmazonCloudWatchAmazonCloudwatchApiApiSchema,
    treatMissingData: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    warmUpConfiguration: s.optional(s.lazy(() => warmUpConfigurationSchema)),
    actionConfiguration: s.optional(s.lazy(() => actionConfigurationSchema)),
    _keysMap: {
      alarmName: "AlarmName",
      alarmDescription: "AlarmDescription",
      scheduledQueryConfiguration: "ScheduledQueryConfiguration",
      actionLogLineCount: "ActionLogLineCount",
      actionLogLineRoleArn: "ActionLogLineRoleArn",
      actionsEnabled: "ActionsEnabled",
      okActions: "OKActions",
      alarmActions: "AlarmActions",
      insufficientDataActions: "InsufficientDataActions",
      queryResultsToEvaluate: "QueryResultsToEvaluate",
      queryResultsToAlarm: "QueryResultsToAlarm",
      threshold: "Threshold",
      comparisonOperator: "ComparisonOperator",
      treatMissingData: "TreatMissingData",
      tags: "Tags",
      warmUpConfiguration: "WarmUpConfiguration",
      actionConfiguration: "ActionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
