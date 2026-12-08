import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveWorkloadRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** The ID of the workload. */
  workloadId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeWorkloadRequestSchema: Schema<RemoveWorkloadRequest> = s.object<RemoveWorkloadRequest>(
  {
    resourceGroupName: s.string(),
    componentName: s.string(),
    workloadId: s.string(),
    _keysMap: {
      resourceGroupName: "ResourceGroupName",
      componentName: "ComponentName",
      workloadId: "WorkloadId",
    },
  },
  { additionalProperties: s.json() },
);
