import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runTypeSchema, type RunType } from "./run-type.js";

export type CanaryRunsRequest = {
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent GetCanaryRuns operation to retrieve the next set of results. When auto retry is
   * enabled for the canary, the first subsequent retry is suffixed with *1 indicating its the first
   * retry and the next subsequent try is suffixed with *2.
   */
  nextToken?: string;
  /**
   * Specify this parameter to limit how many runs are returned each time you use the GetCanaryRuns
   * operation. If you omit this parameter, the default of 100 is used.
   */
  maxResults?: number;
  /**
   * The DryRunId associated with an existing canary’s dry run. You can use this DryRunId to
   * retrieve information about the dry run.
   */
  dryRunId?: string;
  /**
   * When you provide RunType=CANARY_RUN and dryRunId, you will get an exception When a value is not
   * provided for RunType, the default value is CANARY_RUN When CANARY_RUN is provided, all canary
   * runs excluding dry runs are returned When DRY_RUN is provided, all dry runs excluding canary
   * runs are returned
   */
  runType?: RunType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryRunsRequestSchema: Schema<CanaryRunsRequest> = s.object<CanaryRunsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    dryRunId: s.optional(s.string()),
    runType: s.optional(s.lazy(() => runTypeSchema)),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      dryRunId: "DryRunId",
      runType: "RunType",
    },
  },
  { additionalProperties: s.json() },
);
