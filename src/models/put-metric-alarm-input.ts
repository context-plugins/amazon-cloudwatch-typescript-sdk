import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionConfigurationSchema, type ActionConfiguration } from "./action-configuration.js";
import {
  comparisonOperatorPutMetricAlarmInputSchema,
  type ComparisonOperatorPutMetricAlarmInput,
} from "./comparison-operator-put-metric-alarm-input.js";
import { dimensionSchema, type Dimension } from "./dimension.js";
import { evaluationCriteriaSchema, type EvaluationCriteria } from "./evaluation-criteria.js";
import { evaluationWindowSchema, type EvaluationWindow } from "./evaluation-window.js";
import { metricDataQuerySchema, type MetricDataQuery } from "./metric-data-query.js";
import {
  statisticPutMetricAlarmInputSchema,
  type StatisticPutMetricAlarmInput,
} from "./statistic-put-metric-alarm-input.js";
import { tagSchema, type Tag } from "./tag.js";
import {
  unitPutMetricAlarmInputSchema,
  type UnitPutMetricAlarmInput,
} from "./unit-put-metric-alarm-input.js";
import { warmUpConfigurationSchema, type WarmUpConfiguration } from "./warm-up-configuration.js";

export type PutMetricAlarmInput = {
  /**
   * The name for the alarm. This name must be unique within the Region. The name must contain only
   * UTF-8 characters, and can't contain ASCII control characters
   */
  alarmName: string;
  /** The description for the alarm. */
  alarmDescription?: string;
  /**
   * Indicates whether actions should be executed during any changes to the alarm state. The default
   * is TRUE.
   */
  actionsEnabled?: boolean;
  /**
   * The actions to execute when this alarm transitions to an OK state from any other state. Each
   * action is specified as an Amazon Resource Name (ARN). Valid values: EC2 actions:
   * arn:aws:automate:region:ec2:stop arn:aws:automate:region:ec2:terminate
   * arn:aws:automate:region:ec2:reboot arn:aws:automate:region:ec2:recover
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Stop/1.0
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Terminate/1.0
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Reboot/1.0
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.Insta
   */
  okActions?: string[];
  /**
   * The actions to execute when this alarm transitions to the ALARM state from any other state.
   * Each action is specified as an Amazon Resource Name (ARN). Valid values: EC2 actions:
   * arn:aws:automate:region:ec2:stop arn:aws:automate:region:ec2:terminate
   * arn:aws:automate:region:ec2:reboot arn:aws:automate:region:ec2:recover
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Stop/1.0
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Terminate/1.0
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Reboot/1.0
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.I
   */
  alarmActions?: string[];
  /**
   * The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any
   * other state. Each action is specified as an Amazon Resource Name (ARN). Valid values: EC2
   * actions: arn:aws:automate:region:ec2:stop arn:aws:automate:region:ec2:terminate
   * arn:aws:automate:region:ec2:reboot arn:aws:automate:region:ec2:recover
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Stop/1.0
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Terminate/1.0
   * arn:aws:swf:region:account-id:action/actions/AWS_EC2.InstanceId.Reboot/1.0
   * arn:aws:swf:region:account-id:action/actio
   */
  insufficientDataActions?: string[];
  /**
   * The name for the metric associated with the alarm. For each PutMetricAlarm operation, you must
   * specify either MetricName, a Metrics array, or an EvaluationCriteria. If you are creating an
   * alarm based on a math expression, you cannot specify this parameter, or any of the Namespace,
   * Dimensions, Period, Unit, Statistic, or ExtendedStatistic parameters. Instead, you specify all
   * this information in the Metrics array.
   */
  metricName?: string;
  /** The namespace for the metric associated specified in MetricName. */
  namespace?: string;
  /**
   * The statistic for the metric specified in MetricName, other than percentile. For percentile
   * statistics, use ExtendedStatistic. When you call PutMetricAlarm and specify a MetricName, you
   * must specify either Statistic or ExtendedStatistic, but not both.
   */
  statistic?: StatisticPutMetricAlarmInput;
  /**
   * The extended statistic for the metric specified in MetricName. When you call PutMetricAlarm and
   * specify a MetricName, you must specify either Statistic or ExtendedStatistic but not both. If
   * you specify ExtendedStatistic, the following are valid values: p90 tm90 tc90 ts90 wm90 IQM
   * PR(n:m) where n and m are values of the metric TC(X%:X%) where X is between 10 and 90
   * inclusive. TM(X%:X%) where X is between 10 and 90 inclusive. TS(X%:X%) where X is between 10
   * and 90 inclusive. WM(X%:X%) where X is between 10 and 90 inclusive. For more information about
   * these extended statistics, see CloudWatch sta
   */
  extendedStatistic?: string;
  /** The dimensions for the metric specified in MetricName. */
  dimensions?: Dimension[];
  /**
   * The length, in seconds, used each time the metric specified in MetricName is evaluated. Valid
   * values are 10, 20, 30, and any multiple of 60. Period is required for alarms based on static
   * thresholds. If you are creating an alarm based on a metric math expression, you specify the
   * period for each metric within the objects in the Metrics array. Be sure to specify 10, 20, or
   * 30 only for metrics that are stored by a PutMetricData call with a StorageResolution of 1. If
   * you specify a period of 10, 20, or 30 for a metric that does not have sub-minute resolution,
   * the alarm still attempts to gather data
   */
  period?: number;
  /**
   * The unit of measure for the statistic. For example, the units for the Amazon EC2 NetworkIn
   * metric are Bytes because NetworkIn tracks the number of bytes that an instance receives on all
   * network interfaces. You can also specify a unit when you create a custom metric. Units help
   * provide conceptual meaning to your data. Metric data points that specify a unit of measure,
   * such as Percent, are aggregated separately. If you are creating an alarm based on a metric math
   * expression, you can specify the unit for each metric (if needed) within the objects in the
   * Metrics array. If you don't specify Unit, C
   */
  unit?: UnitPutMetricAlarmInput;
  /**
   * The number of periods over which data is compared to the specified threshold. If you are
   * setting an alarm that requires that a number of consecutive data points be breaching to trigger
   * the alarm, this value specifies that number. If you are setting an "M out of N" alarm, this
   * value is the N.
   */
  evaluationPeriods?: number;
  /**
   * The number of data points that must be breaching to trigger the alarm. This is used only if you
   * are setting an "M out of N" alarm. In that case, this value is the M. For more information, see
   * Evaluating an Alarm in the Amazon CloudWatch User Guide.
   */
  datapointsToAlarm?: number;
  /**
   * The value against which the specified statistic is compared. This parameter is required for
   * alarms based on static thresholds, but should not be used for alarms based on anomaly detection
   * models.
   */
  threshold?: number;
  /**
   * The arithmetic operation to use when comparing the specified statistic and threshold. The
   * specified statistic value is used as the first operand. The values
   * LessThanLowerOrGreaterThanUpperThreshold, LessThanLowerThreshold, and GreaterThanUpperThreshold
   * are used only for alarms based on anomaly detection models.
   */
  comparisonOperator?: ComparisonOperatorPutMetricAlarmInput;
  /**
   * Sets how this alarm is to handle missing data points. If TreatMissingData is omitted, the
   * default behavior of missing is used. For more information, see Configuring How CloudWatch
   * Alarms Treats Missing Data. Valid Values: breaching | notBreaching | ignore | missing Alarms
   * that evaluate metrics in the AWS/DynamoDB namespace always ignore missing data even if you
   * choose a different option for TreatMissingData. When an AWS/DynamoDB metric has missing data,
   * alarms that evaluate that metric remain in their current state. This parameter is not
   * applicable to PromQL alarms.
   */
  treatMissingData?: string;
  /**
   * Used only for alarms based on percentiles. If you specify ignore, the alarm state does not
   * change during periods with too few data points to be statistically significant. If you specify
   * evaluate or omit this parameter, the alarm is always evaluated and possibly changes state no
   * matter how many data points are available. For more information, see Percentile-Based
   * CloudWatch Alarms and Low Data Samples. Valid Values: evaluate | ignore
   */
  evaluateLowSampleCountPercentile?: string;
  /**
   * An array of MetricDataQuery structures that enable you to create an alarm based on the result
   * of a metric math expression. For each PutMetricAlarm operation, you must specify either
   * MetricName, a Metrics array, or an EvaluationCriteria. Each item in the Metrics array either
   * retrieves a metric or performs a math expression. One item in the Metrics array is the
   * expression that the alarm watches. You designate this expression by setting ReturnData to true
   * for this object in the array. For more information, see MetricDataQuery. If you use the Metrics
   * parameter, you cannot include the Namespace, Me
   */
  metrics?: MetricDataQuery[];
  /**
   * A list of key-value pairs to associate with the alarm. You can associate as many as 50 tags
   * with an alarm. To be able to associate tags with the alarm when you create the alarm, you must
   * have the cloudwatch:TagResource permission. Tags can help you organize and categorize your
   * resources. You can also use them to scope user permissions by granting a user permission to
   * access or change only resources with certain tag values. If you are using this operation to
   * update an existing alarm, any tags you specify in this parameter are ignored. To change the
   * tags of an existing alarm, use TagResource or
   */
  tags?: Tag[];
  /**
   * If this is an alarm based on an anomaly detection model, make this value match the ID of the
   * ANOMALY_DETECTION_BAND function. For an example of how to use this parameter, see the Anomaly
   * Detection Model Alarm example on this page. If your alarm uses this parameter, it cannot have
   * Auto Scaling actions.
   */
  thresholdMetricId?: string;
  /** Exactly one member is set. */
  evaluationWindow?: EvaluationWindow;
  warmUpConfiguration?: WarmUpConfiguration;
  /** Exactly one member is set. */
  evaluationCriteria?: EvaluationCriteria;
  /**
   * The frequency, in seconds, at which the alarm is evaluated. Valid values are 10, 20, 30, and
   * any multiple of 60. This parameter is required for alarms that use EvaluationCriteria, and
   * cannot be specified for alarms configured with MetricName or Metrics.
   */
  evaluationInterval?: number;
  actionConfiguration?: ActionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putMetricAlarmInputSchema: Schema<PutMetricAlarmInput> = s.object<PutMetricAlarmInput>(
  {
    alarmName: s.string(),
    alarmDescription: s.optional(s.string()),
    actionsEnabled: s.optional(s.boolean()),
    okActions: s.optional(s.array(s.string())),
    alarmActions: s.optional(s.array(s.string())),
    insufficientDataActions: s.optional(s.array(s.string())),
    metricName: s.optional(s.string()),
    namespace: s.optional(s.string()),
    statistic: s.optional(s.lazy(() => statisticPutMetricAlarmInputSchema)),
    extendedStatistic: s.optional(s.string()),
    dimensions: s.optional(s.array(s.lazy(() => dimensionSchema))),
    period: s.optional(s.int()),
    unit: s.optional(s.lazy(() => unitPutMetricAlarmInputSchema)),
    evaluationPeriods: s.optional(s.int()),
    datapointsToAlarm: s.optional(s.int()),
    threshold: s.optional(s.float64()),
    comparisonOperator: s.optional(s.lazy(() => comparisonOperatorPutMetricAlarmInputSchema)),
    treatMissingData: s.optional(s.string()),
    evaluateLowSampleCountPercentile: s.optional(s.string()),
    metrics: s.optional(s.array(s.lazy(() => metricDataQuerySchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    thresholdMetricId: s.optional(s.string()),
    evaluationWindow: s.optional(s.lazy(() => evaluationWindowSchema)),
    warmUpConfiguration: s.optional(s.lazy(() => warmUpConfigurationSchema)),
    evaluationCriteria: s.optional(s.lazy(() => evaluationCriteriaSchema)),
    evaluationInterval: s.optional(s.int()),
    actionConfiguration: s.optional(s.lazy(() => actionConfigurationSchema)),
    _keysMap: {
      alarmName: "AlarmName",
      alarmDescription: "AlarmDescription",
      actionsEnabled: "ActionsEnabled",
      okActions: "OKActions",
      alarmActions: "AlarmActions",
      insufficientDataActions: "InsufficientDataActions",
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
      tags: "Tags",
      thresholdMetricId: "ThresholdMetricId",
      evaluationWindow: "EvaluationWindow",
      warmUpConfiguration: "WarmUpConfiguration",
      evaluationCriteria: "EvaluationCriteria",
      evaluationInterval: "EvaluationInterval",
      actionConfiguration: "ActionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
