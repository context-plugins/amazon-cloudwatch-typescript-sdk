import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionConfigurationSchema, type ActionConfiguration } from "./action-configuration.js";
import {
  comparisonOperatorLogAlarmSchema,
  type ComparisonOperatorLogAlarm,
} from "./comparison-operator-log-alarm.js";
import { evaluationStateLogAlarmSchema, type EvaluationStateLogAlarm } from "./evaluation-state-log-alarm.js";
import {
  scheduledQueryConfigurationSchema,
  type ScheduledQueryConfiguration,
} from "./scheduled-query-configuration.js";
import { stateValueSchema, type StateValue } from "./state-value.js";
import { warmUpConfigurationSchema, type WarmUpConfiguration } from "./warm-up-configuration.js";

export type LogAlarm = {
  /** The name of the alarm. */
  alarmName?: string;
  /** The Amazon Resource Name (ARN) of the alarm. */
  alarmArn?: string;
  /** The description of the alarm. */
  alarmDescription?: string;
  /** The time stamp of the last update to the alarm configuration. */
  alarmConfigurationUpdatedTimestamp?: Date;
  /** Indicates whether actions should be executed during any changes to the alarm state. */
  actionsEnabled?: boolean;
  /**
   * The actions to execute when this alarm transitions to the OK state from any other state. Each
   * action is specified as an Amazon Resource Name (ARN).
   */
  okActions?: string[];
  /**
   * The actions to execute when this alarm transitions to the ALARM state from any other state.
   * Each action is specified as an Amazon Resource Name (ARN).
   */
  alarmActions?: string[];
  /**
   * The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any
   * other state. Each action is specified as an Amazon Resource Name (ARN).
   */
  insufficientDataActions?: string[];
  /** The state value for the alarm. */
  stateValue?: StateValue;
  /** An explanation for the alarm state, in text format. */
  stateReason?: string;
  /** An explanation for the alarm state, in JSON format. */
  stateReasonData?: string;
  /**
   * The time stamp of the last update to the value of either the StateValue or EvaluationState
   * parameters.
   */
  stateUpdatedTimestamp?: Date;
  scheduledQueryConfiguration?: ScheduledQueryConfiguration;
  /**
   * The number of most recent scheduled query results that the alarm evaluates against the
   * threshold (the N in M-of-N evaluation).
   */
  queryResultsToEvaluate?: number;
  /**
   * The number of query results, out of the most recent QueryResultsToEvaluate results, that must
   * breach the threshold to trigger the alarm to transition to ALARM (the M in M-of-N evaluation).
   */
  queryResultsToAlarm?: number;
  /** The value to compare with the aggregated query result. */
  threshold?: number;
  /**
   * The arithmetic operation to use when comparing the aggregated query result and the threshold.
   * The aggregated query result is used as the first operand.
   */
  comparisonOperator?: ComparisonOperatorLogAlarm;
  /**
   * How this alarm handles missing data points. Valid values are breaching, notBreaching, ignore,
   * and missing.
   */
  treatMissingData?: string;
  /** The date and time that the alarm's StateValue most recently changed. */
  stateTransitionedTimestamp?: Date;
  /**
   * If the value of this field is EVALUATION_ERROR, it indicates configuration errors in the alarm
   * setup that require review and correction. Refer to the StateReason field of the alarm for more
   * details. If the value of this field is EVALUATION_FAILURE, it indicates temporary CloudWatch
   * issues. We recommend manual monitoring until the issue is resolved. If the value of this field
   * is PARTIAL_DATA, it indicates that the query returned the maximum 500 contributor groups but
   * more matched. The alarm evaluates the available contributors, but results might be incomplete.
   */
  evaluationState?: EvaluationStateLogAlarm;
  /**
   * The number of log lines from the most recent scheduled query execution that are included in
   * alarm action notifications. Valid range is 0 through 50. A value of 0 means no log lines are
   * included.
   */
  actionLogLineCount?: number;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that CloudWatch assumes to retrieve log events
   * for inclusion in alarm action notifications. Set when ActionLogLineCount is greater than 0.
   */
  actionLogLineRoleArn?: string;
  warmUpConfiguration?: WarmUpConfiguration;
  actionConfiguration?: ActionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logAlarmSchema: Schema<LogAlarm> = s.object<LogAlarm>(
  {
    alarmName: s.optional(s.string()),
    alarmArn: s.optional(s.string()),
    alarmDescription: s.optional(s.string()),
    alarmConfigurationUpdatedTimestamp: s.optional(s.dateTime()),
    actionsEnabled: s.optional(s.boolean()),
    okActions: s.optional(s.array(s.string())),
    alarmActions: s.optional(s.array(s.string())),
    insufficientDataActions: s.optional(s.array(s.string())),
    stateValue: s.optional(s.lazy(() => stateValueSchema)),
    stateReason: s.optional(s.string()),
    stateReasonData: s.optional(s.string()),
    stateUpdatedTimestamp: s.optional(s.dateTime()),
    scheduledQueryConfiguration: s.optional(s.lazy(() => scheduledQueryConfigurationSchema)),
    queryResultsToEvaluate: s.optional(s.int()),
    queryResultsToAlarm: s.optional(s.int()),
    threshold: s.optional(s.float64()),
    comparisonOperator: s.optional(s.lazy(() => comparisonOperatorLogAlarmSchema)),
    treatMissingData: s.optional(s.string()),
    stateTransitionedTimestamp: s.optional(s.dateTime()),
    evaluationState: s.optional(s.lazy(() => evaluationStateLogAlarmSchema)),
    actionLogLineCount: s.optional(s.int()),
    actionLogLineRoleArn: s.optional(s.string()),
    warmUpConfiguration: s.optional(s.lazy(() => warmUpConfigurationSchema)),
    actionConfiguration: s.optional(s.lazy(() => actionConfigurationSchema)),
    _keysMap: {
      alarmName: "AlarmName",
      alarmArn: "AlarmArn",
      alarmDescription: "AlarmDescription",
      alarmConfigurationUpdatedTimestamp: "AlarmConfigurationUpdatedTimestamp",
      actionsEnabled: "ActionsEnabled",
      okActions: "OKActions",
      alarmActions: "AlarmActions",
      insufficientDataActions: "InsufficientDataActions",
      stateValue: "StateValue",
      stateReason: "StateReason",
      stateReasonData: "StateReasonData",
      stateUpdatedTimestamp: "StateUpdatedTimestamp",
      scheduledQueryConfiguration: "ScheduledQueryConfiguration",
      queryResultsToEvaluate: "QueryResultsToEvaluate",
      queryResultsToAlarm: "QueryResultsToAlarm",
      threshold: "Threshold",
      comparisonOperator: "ComparisonOperator",
      treatMissingData: "TreatMissingData",
      stateTransitionedTimestamp: "StateTransitionedTimestamp",
      evaluationState: "EvaluationState",
      actionLogLineCount: "ActionLogLineCount",
      actionLogLineRoleArn: "ActionLogLineRoleArn",
      warmUpConfiguration: "WarmUpConfiguration",
      actionConfiguration: "ActionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
