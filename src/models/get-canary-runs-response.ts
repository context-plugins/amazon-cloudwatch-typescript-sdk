import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canaryRunSchema, type CanaryRun } from "./canary-run.js";

export type GetCanaryRunsResponse = {
  /**
   * An array of structures. Each structure contains the details of one of the retrieved canary
   * runs.
   */
  canaryRuns?: CanaryRun[];
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent GetCanaryRuns operation to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCanaryRunsResponseSchema: Schema<GetCanaryRunsResponse> = s.object<GetCanaryRunsResponse>(
  {
    canaryRuns: s.optional(s.array(s.lazy(() => canaryRunSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      canaryRuns: "CanaryRuns",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
