import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionConfigurationSchema, type ActionConfiguration } from "./action-configuration.js";
import { comparisonOperatorSchema, type ComparisonOperator } from "./comparison-operator.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { evaluationCriteriaSchema, type EvaluationCriteria } from "./evaluation-criteria.js";
import { evaluationStateSchema, type EvaluationState } from "./evaluation-state.js";
import { evaluationWindowSchema, type EvaluationWindow } from "./evaluation-window.js";
import { metricDataQuerySchema, type MetricDataQuery } from "./metric-data-query.js";
import { stateValueSchema, type StateValue } from "./state-value.js";
import { statisticMetricAlarmSchema, type StatisticMetricAlarm } from "./statistic-metric-alarm.js";
import { unitMetricAlarmSchema, type UnitMetricAlarm } from "./unit-metric-alarm.js";
import { warmUpConfigurationSchema, type WarmUpConfiguration } from "./warm-up-configuration.js";

export type MetricAlarm = {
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
  /**
   * The name of the metric associated with the alarm, if this is an alarm based on a single metric.
   */
  metricName?: string;
  /** The namespace of the metric associated with the alarm. */
  namespace?: string;
  /**
   * The statistic for the metric associated with the alarm, other than percentile. For percentile
   * statistics, use ExtendedStatistic.
   */
  statistic?: StatisticMetricAlarm;
  /**
   * The percentile statistic for the metric associated with the alarm. Specify a value between p0.0
   * and p100.
   */
  extendedStatistic?: string;
  /** The dimensions for the metric associated with the alarm. */
  dimensions?: Dimension[];
  /** The period, in seconds, over which the statistic is applied. */
  period?: number;
  /** The unit of the metric associated with the alarm. */
  unit?: UnitMetricAlarm;
  /** The number of periods over which data is compared to the specified threshold. */
  evaluationPeriods?: number;
  /** The number of data points that must be breaching to trigger the alarm. */
  datapointsToAlarm?: number;
  /** The value to compare with the specified statistic. */
  threshold?: number;
  /**
   * The arithmetic operation to use when comparing the specified statistic and threshold. The
   * specified statistic value is used as the first operand.
   */
  comparisonOperator?: ComparisonOperator;
  /**
   * Sets how this alarm is to handle missing data points. The valid values are breaching,
   * notBreaching, ignore, and missing. For more information, see Configuring how CloudWatch alarms
   * treat missing data. If this parameter is omitted, the default behavior of missing is used. This
   * parameter is not applicable to PromQL alarms.
   */
  treatMissingData?: string;
  /**
   * Used only for alarms based on percentiles. If ignore, the alarm state does not change during
   * periods with too few data points to be statistically significant. If evaluate or this parameter
   * is not used, the alarm is always evaluated and possibly changes state no matter how many data
   * points are available.
   */
  evaluateLowSampleCountPercentile?: string;
  /**
   * An array of MetricDataQuery structures, used in an alarm based on a metric math expression.
   * Each structure either retrieves a metric or performs a math expression. One item in the Metrics
   * array is the math expression that the alarm watches. This expression by designated by having
   * ReturnData set to true.
   */
  metrics?: MetricDataQuery[];
  /**
   * In an alarm based on an anomaly detection model, this is the ID of the ANOMALY_DETECTION_BAND
   * function used as the threshold for the alarm.
   */
  thresholdMetricId?: string;
  /**
   * If the value of this field is PARTIAL_DATA, it indicates that not all the available data was
   * able to be retrieved due to quota limitations. For more information, see Create alarms on
   * Metrics Insights queries. If the value of this field is EVALUATION_ERROR, it indicates
   * configuration errors in alarm setup that require review and correction. Refer to StateReason
   * field of the alarm for more details. If the value of this field is EVALUATION_FAILURE, it
   * indicates temporary CloudWatch issues. We recommend manual monitoring until the issue is
   * resolved
   */
  evaluationState?: EvaluationState;
  /** The date and time that the alarm's StateValue most recently changed. */
  stateTransitionedTimestamp?: Date;
  /** Exactly one member is set. */
  evaluationWindow?: EvaluationWindow;
  warmUpConfiguration?: WarmUpConfiguration;
  /** Exactly one member is set. */
  evaluationCriteria?: EvaluationCriteria;
  /** The frequency, in seconds, at which the alarm is evaluated. */
  evaluationInterval?: number;
  actionConfiguration?: ActionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricAlarmSchema: Schema<MetricAlarm> = s.object<MetricAlarm>(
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
    metricName: s.optional(s.string()),
    namespace: s.optional(s.string()),
    statistic: s.optional(s.lazy(() => statisticMetricAlarmSchema)),
    extendedStatistic: s.optional(s.string()),
    dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
    period: s.optional(s.int()),
    unit: s.optional(s.lazy(() => unitMetricAlarmSchema)),
    evaluationPeriods: s.optional(s.int()),
    datapointsToAlarm: s.optional(s.int()),
    threshold: s.optional(s.float64()),
    comparisonOperator: s.optional(s.lazy(() => comparisonOperatorSchema)),
    treatMissingData: s.optional(s.string()),
    evaluateLowSampleCountPercentile: s.optional(s.string()),
    metrics: s.optional(s.array(s.lazy(() => metricDataQuerySchema))),
    thresholdMetricId: s.optional(s.string()),
    evaluationState: s.optional(s.lazy(() => evaluationStateSchema)),
    stateTransitionedTimestamp: s.optional(s.dateTime()),
    evaluationWindow: s.optional(s.lazy(() => evaluationWindowSchema)),
    warmUpConfiguration: s.optional(s.lazy(() => warmUpConfigurationSchema)),
    evaluationCriteria: s.optional(s.lazy(() => evaluationCriteriaSchema)),
    evaluationInterval: s.optional(s.int()),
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
      metricName: "MetricName",
      namespace: "Namespace",
      statistic: "Statistic",
      extendedStatistic: "ExtendedStatistic",
      dimensions: "Dimensions",
      period: "Period",
      unit: "Unit",
      evaluationPeriods: "EvaluationPeriods",
      datapointsToAlarm: "DatapointsToAlarm",
      threshold: "Threshold",
      comparisonOperator: "ComparisonOperator",
      treatMissingData: "TreatMissingData",
      evaluateLowSampleCountPercentile: "EvaluateLowSampleCountPercentile",
      metrics: "Metrics",
      thresholdMetricId: "ThresholdMetricId",
      evaluationState: "EvaluationState",
      stateTransitionedTimestamp: "StateTransitionedTimestamp",
      evaluationWindow: "EvaluationWindow",
      warmUpConfiguration: "WarmUpConfiguration",
      evaluationCriteria: "EvaluationCriteria",
      evaluationInterval: "EvaluationInterval",
      actionConfiguration: "ActionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
