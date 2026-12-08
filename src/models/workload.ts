import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tierWorkloadSchema, type TierWorkload } from "./tier-workload.js";

export type Workload = {
  /** The ID of the workload. */
  workloadId?: string;
  /** The name of the component. */
  componentName?: string;
  /** The name of the workload. */
  workloadName?: string;
  /** The tier of the workload. */
  tier?: TierWorkload;
  /**
   * If logging is supported for the resource type, shows whether the component has configured logs
   * to be monitored.
   */
  workloadRemarks?: string;
  /**
   * Indicates whether all of the component configurations required to monitor a workload were
   * provided.
   */
  missingWorkloadConfig?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workloadSchema: Schema<Workload> = s.object<Workload>(
  {
    workloadId: s.optional(s.string()),
    componentName: s.optional(s.string()),
    workloadName: s.optional(s.string()),
    tier: s.optional(s.lazy(() => tierWorkloadSchema)),
    workloadRemarks: s.optional(s.string()),
    missingWorkloadConfig: s.optional(s.boolean()),
    _keysMap: {
      workloadId: "WorkloadId",
      componentName: "ComponentName",
      workloadName: "WorkloadName",
      tier: "Tier",
      workloadRemarks: "WorkloadRemarks",
      missingWorkloadConfig: "MissingWorkloadConfig",
    },
  },
  { additionalProperties: s.json() },
);
