import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workloadConfigurationSchema, type WorkloadConfiguration } from "./workload-configuration.js";

export type AddWorkloadRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  workloadConfiguration: WorkloadConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addWorkloadRequestSchema: Schema<AddWorkloadRequest> = s.object<AddWorkloadRequest>(
  {
    resourceGroupName: s.string(),
    componentName: s.string(),
    workloadConfiguration: workloadConfigurationSchema,
    _keysMap: {
      resourceGroupName: "ResourceGroupName",
      componentName: "ComponentName",
      workloadConfiguration: "WorkloadConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
