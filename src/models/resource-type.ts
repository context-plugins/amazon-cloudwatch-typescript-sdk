import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResourceType = {
  AwsCloudWatchMetric: "AWS::CloudWatch::Metric",
  AwsLogsLogGroup: "AWS::Logs::LogGroup",
  AwsXRayTrace: "AWS::XRay::Trace",
  AwsApplicationInsightsApplication: "AWS::ApplicationInsights::Application",
  AwsInternetMonitorMonitor: "AWS::InternetMonitor::Monitor",
  AwsApplicationSignalsService: "AWS::ApplicationSignals::Service",
  AwsApplicationSignalsServiceLevelObjective: "AWS::ApplicationSignals::ServiceLevelObjective",
} as const;
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType] | (string & {});

export const resourceTypeSchema: EnumSchema<ResourceType> = s.enumOf<ResourceType>(ResourceType);
