import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  tierAmazonCloudWatchWorkloadApiSchema,
  type TierAmazonCloudWatchWorkloadApi,
} from "./tier-amazon-cloud-watch-workload-api.js";

export type WorkloadConfiguration = {
  /** The name of the workload. */
  workloadName?: string;
  /** The configuration of the workload tier. */
  tier?: TierAmazonCloudWatchWorkloadApi;
  /** The configuration settings of the workload. */
  configuration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workloadConfigurationSchema: Schema<WorkloadConfiguration> = s.object<WorkloadConfiguration>(
  {
    workloadName: s.optional(s.string()),
    tier: s.optional(s.lazy(() => tierAmazonCloudWatchWorkloadApiSchema)),
    configuration: s.optional(s.string()),
    _keysMap: {
      workloadName: "WorkloadName",
      tier: "Tier",
      configuration: "Configuration",
    },
  },
  { additionalProperties: s.json() },
);
