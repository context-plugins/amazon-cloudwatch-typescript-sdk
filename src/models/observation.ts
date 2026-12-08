import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cloudWatchEventSourceSchema, type CloudWatchEventSource } from "./cloud-watch-event-source.js";
import { logFilterSchema, type LogFilter } from "./log-filter.js";

export type Observation = {
  /** The ID of the observation type. */
  id?: string;
  /** The time when the observation was first detected, in epoch seconds. */
  startTime?: Date;
  /** The time when the observation ended, in epoch seconds. */
  endTime?: Date;
  /** The source type of the observation. */
  sourceType?: string;
  /** The source resource ARN of the observation. */
  sourceArn?: string;
  /** The log group name. */
  logGroup?: string;
  /** The timestamp in the CloudWatch Logs that specifies when the matched line occurred. */
  lineTime?: Date;
  /** The log text of the observation. */
  logText?: string;
  /** The log filter of the observation. */
  logFilter?: LogFilter;
  /** The namespace of the observation metric. */
  metricNamespace?: string;
  /** The name of the observation metric. */
  metricName?: string;
  /** The unit of the source observation metric. */
  unit?: string;
  /** The value of the source observation metric. */
  value?: number;
  /** The ID of the CloudWatch Event-based observation related to the detected problem. */
  cloudWatchEventId?: string;
  /** The source of the CloudWatch Event. */
  cloudWatchEventSource?: CloudWatchEventSource;
  /**
   * The detail type of the CloudWatch Event-based observation, for example, EC2 Instance
   * State-change Notification.
   */
  cloudWatchEventDetailType?: string;
  /** The Amazon Resource Name (ARN) of the Health Event-based observation. */
  healthEventArn?: string;
  /** The service to which the Health Event belongs, such as EC2. */
  healthService?: string;
  /** The type of the Health event, for example, AWS_EC2_POWER_CONNECTIVITY_ISSUE. */
  healthEventTypeCode?: string;
  /** The category of the Health event, such as issue. */
  healthEventTypeCategory?: string;
  /** The description of the Health event provided by the service, such as Amazon EC2. */
  healthEventDescription?: string;
  /** The deployment ID of the CodeDeploy-based observation related to the detected problem. */
  codeDeployDeploymentId?: string;
  /** The deployment group to which the CodeDeploy deployment belongs. */
  codeDeployDeploymentGroup?: string;
  /** The status of the CodeDeploy deployment, for example SUCCESS or FAILURE. */
  codeDeployState?: string;
  /** The CodeDeploy application to which the deployment belongs. */
  codeDeployApplication?: string;
  /** The instance group to which the CodeDeploy instance belongs. */
  codeDeployInstanceGroupId?: string;
  /** The state of the instance, such as STOPPING or TERMINATING. */
  ec2State?: string;
  /** The category of an RDS event. */
  rdsEventCategories?: string;
  /** The message of an RDS event. */
  rdsEventMessage?: string;
  /** The name of the S3 CloudWatch Event-based observation. */
  s3EventName?: string;
  /** The Amazon Resource Name (ARN) of the step function execution-based observation. */
  statesExecutionArn?: string;
  /** The Amazon Resource Name (ARN) of the step function-based observation. */
  statesArn?: string;
  /** The status of the step function-related observation. */
  statesStatus?: string;
  /** The input to the step function-based observation. */
  statesInput?: string;
  /** The type of EBS CloudWatch event, such as createVolume, deleteVolume or attachVolume. */
  ebsEvent?: string;
  /** The result of an EBS CloudWatch event, such as failed or succeeded. */
  ebsResult?: string;
  /** The cause of an EBS CloudWatch event. */
  ebsCause?: string;
  /** The request ID of an EBS CloudWatch event. */
  ebsRequestId?: string;
  /** The X-Ray request fault percentage for this node. */
  xRayFaultPercent?: number;
  /** The X-Ray request throttle percentage for this node. */
  xRayThrottlePercent?: number;
  /** The X-Ray request error percentage for this node. */
  xRayErrorPercent?: number;
  /** The X-Ray request count for this node. */
  xRayRequestCount?: number;
  /** The X-Ray node request average latency for this node. */
  xRayRequestAverageLatency?: number;
  /** The name of the X-Ray node. */
  xRayNodeName?: string;
  /** The type of the X-Ray node. */
  xRayNodeType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const observationSchema: Schema<Observation> = s.object<Observation>(
  {
    id: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    sourceType: s.optional(s.string()),
    sourceArn: s.optional(s.string()),
    logGroup: s.optional(s.string()),
    lineTime: s.optional(s.dateTime()),
    logText: s.optional(s.string()),
    logFilter: s.optional(s.lazy(() => logFilterSchema)),
    metricNamespace: s.optional(s.string()),
    metricName: s.optional(s.string()),
    unit: s.optional(s.string()),
    value: s.optional(s.float64()),
    cloudWatchEventId: s.optional(s.string()),
    cloudWatchEventSource: s.optional(s.lazy(() => cloudWatchEventSourceSchema)),
    cloudWatchEventDetailType: s.optional(s.string()),
    healthEventArn: s.optional(s.string()),
    healthService: s.optional(s.string()),
    healthEventTypeCode: s.optional(s.string()),
    healthEventTypeCategory: s.optional(s.string()),
    healthEventDescription: s.optional(s.string()),
    codeDeployDeploymentId: s.optional(s.string()),
    codeDeployDeploymentGroup: s.optional(s.string()),
    codeDeployState: s.optional(s.string()),
    codeDeployApplication: s.optional(s.string()),
    codeDeployInstanceGroupId: s.optional(s.string()),
    ec2State: s.optional(s.string()),
    rdsEventCategories: s.optional(s.string()),
    rdsEventMessage: s.optional(s.string()),
    s3EventName: s.optional(s.string()),
    statesExecutionArn: s.optional(s.string()),
    statesArn: s.optional(s.string()),
    statesStatus: s.optional(s.string()),
    statesInput: s.optional(s.string()),
    ebsEvent: s.optional(s.string()),
    ebsResult: s.optional(s.string()),
    ebsCause: s.optional(s.string()),
    ebsRequestId: s.optional(s.string()),
    xRayFaultPercent: s.optional(s.int()),
    xRayThrottlePercent: s.optional(s.int()),
    xRayErrorPercent: s.optional(s.int()),
    xRayRequestCount: s.optional(s.int()),
    xRayRequestAverageLatency: s.optional(s.int()),
    xRayNodeName: s.optional(s.string()),
    xRayNodeType: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      startTime: "StartTime",
      endTime: "EndTime",
      sourceType: "SourceType",
      sourceArn: "SourceARN",
      logGroup: "LogGroup",
      lineTime: "LineTime",
      logText: "LogText",
      logFilter: "LogFilter",
      metricNamespace: "MetricNamespace",
      metricName: "MetricName",
      unit: "Unit",
      value: "Value",
      cloudWatchEventId: "CloudWatchEventId",
      cloudWatchEventSource: "CloudWatchEventSource",
      cloudWatchEventDetailType: "CloudWatchEventDetailType",
      healthEventArn: "HealthEventArn",
      healthService: "HealthService",
      healthEventTypeCode: "HealthEventTypeCode",
      healthEventTypeCategory: "HealthEventTypeCategory",
      healthEventDescription: "HealthEventDescription",
      codeDeployDeploymentId: "CodeDeployDeploymentId",
      codeDeployDeploymentGroup: "CodeDeployDeploymentGroup",
      codeDeployState: "CodeDeployState",
      codeDeployApplication: "CodeDeployApplication",
      codeDeployInstanceGroupId: "CodeDeployInstanceGroupId",
      ec2State: "Ec2State",
      rdsEventCategories: "RdsEventCategories",
      rdsEventMessage: "RdsEventMessage",
      s3EventName: "S3EventName",
      statesExecutionArn: "StatesExecutionArn",
      statesArn: "StatesArn",
      statesStatus: "StatesStatus",
      statesInput: "StatesInput",
      ebsEvent: "EbsEvent",
      ebsResult: "EbsResult",
      ebsCause: "EbsCause",
      ebsRequestId: "EbsRequestId",
      xRayFaultPercent: "XRayFaultPercent",
      xRayThrottlePercent: "XRayThrottlePercent",
      xRayErrorPercent: "XRayErrorPercent",
      xRayRequestCount: "XRayRequestCount",
      xRayRequestAverageLatency: "XRayRequestAverageLatency",
      xRayNodeName: "XRayNodeName",
      xRayNodeType: "XRayNodeType",
    },
  },
  { additionalProperties: s.json() },
);
