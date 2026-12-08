import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workloadConfigurationSchema, type WorkloadConfiguration } from "./workload-configuration.js";

export type DescribeWorkloadResponse = {
  /** The ID of the workload. */
  workloadId?: string;
  /**
   * If logging is supported for the resource type, shows whether the component has configured logs
   * to be monitored.
   */
  workloadRemarks?: string;
  workloadConfiguration?: WorkloadConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWorkloadResponseSchema: Schema<DescribeWorkloadResponse> =
  s.object<DescribeWorkloadResponse>(
    {
      workloadId: s.optional(s.string()),
      workloadRemarks: s.optional(s.string()),
      workloadConfiguration: s.optional(s.lazy(() => workloadConfigurationSchema)),
      _keysMap: {
        workloadId: "WorkloadId",
        workloadRemarks: "WorkloadRemarks",
        workloadConfiguration: "WorkloadConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
