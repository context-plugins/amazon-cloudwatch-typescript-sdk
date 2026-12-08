import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeWorkloadRequest = {
  /** The name of the resource group. */
  resourceGroupName: string;
  /** The name of the component. */
  componentName: string;
  /** The ID of the workload. */
  workloadId: string;
  /** The Amazon Web Services account ID for the workload owner. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeWorkloadRequestSchema: Schema<DescribeWorkloadRequest> =
  s.object<DescribeWorkloadRequest>(
    {
      resourceGroupName: s.string(),
      componentName: s.string(),
      workloadId: s.string(),
      accountId: s.optional(s.string()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        componentName: "ComponentName",
        workloadId: "WorkloadId",
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
