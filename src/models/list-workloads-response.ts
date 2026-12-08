import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { workloadSchema, type Workload } from "./workload.js";

export type ListWorkloadsResponse = {
  /** The list of workloads. */
  workloadList?: Workload[];
  /** The token to request the next page of results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listWorkloadsResponseSchema: Schema<ListWorkloadsResponse> = s.object<ListWorkloadsResponse>(
  {
    workloadList: s.optional(s.array(s.lazy(() => workloadSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      workloadList: "WorkloadList",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
