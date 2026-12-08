import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MetricSourceTypeSlosRequest = {
  ServiceOperation: "ServiceOperation",
  CloudWatchMetric: "CloudWatchMetric",
  ServiceDependency: "ServiceDependency",
  AppMonitor: "AppMonitor",
  Canary: "Canary",
  Service: "Service",
} as const;
export type MetricSourceTypeSlosRequest =
  | (typeof MetricSourceTypeSlosRequest)[keyof typeof MetricSourceTypeSlosRequest]
  | (string & {});

export const metricSourceTypeSlosRequestSchema: EnumSchema<MetricSourceTypeSlosRequest> =
  s.enumOf<MetricSourceTypeSlosRequest>(MetricSourceTypeSlosRequest);
