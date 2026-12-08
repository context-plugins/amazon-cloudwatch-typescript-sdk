import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workloadConfigurationSchema, type WorkloadConfiguration } from "./workload-configuration.js";

export type UpdateWorkloadRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** The ID of the workload. */
  workloadId?: string;
  workloadConfiguration: WorkloadConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkloadRequestSchema: Schema<UpdateWorkloadRequest> = s.object<UpdateWorkloadRequest>(
  {
    resourceGroupName: s.string(),
    componentName: s.string(),
    workloadId: s.optional(s.string()),
    workloadConfiguration: workloadConfigurationSchema,
    _keysMap: {
      resourceGroupName: "ResourceGroupName",
      componentName: "ComponentName",
      workloadId: "WorkloadId",
      workloadConfiguration: "WorkloadConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
