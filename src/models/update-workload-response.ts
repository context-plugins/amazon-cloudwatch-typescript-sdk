import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workloadConfigurationSchema, type WorkloadConfiguration } from "./workload-configuration.js";

export type UpdateWorkloadResponse = {
  /** The ID of the workload. */
  workloadId?: string;
  workloadConfiguration?: WorkloadConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateWorkloadResponseSchema: Schema<UpdateWorkloadResponse> = s.object<UpdateWorkloadResponse>(
  {
    workloadId: s.optional(s.string()),
    workloadConfiguration: s.optional(s.lazy(() => workloadConfigurationSchema)),
    _keysMap: {
      workloadId: "WorkloadId",
      workloadConfiguration: "WorkloadConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
