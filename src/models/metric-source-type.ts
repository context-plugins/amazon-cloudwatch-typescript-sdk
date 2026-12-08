import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Displays the SLI metric source type for this SLO. Supported types are: Service operation Service
 * dependency Service CloudWatch metric AppMonitor Canary
 */
export const MetricSourceType = {
  ServiceOperation: "ServiceOperation",
  CloudWatchMetric: "CloudWatchMetric",
  ServiceDependency: "ServiceDependency",
  AppMonitor: "AppMonitor",
  Canary: "Canary",
  Service: "Service",
} as const;
export type MetricSourceType = (typeof MetricSourceType)[keyof typeof MetricSourceType] | (string & {});

export const metricSourceTypeSchema: EnumSchema<MetricSourceType> =
  s.enumOf<MetricSourceType>(MetricSourceType);
