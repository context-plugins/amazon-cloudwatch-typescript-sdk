import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canaryLastRunSchema, type CanaryLastRun } from "./canary-last-run.js";

export type DescribeCanariesLastRunResponse = {
  /** An array that contains the information from the most recent run of each canary. */
  canariesLastRun?: CanaryLastRun[];
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent DescribeCanariesLastRun operation to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCanariesLastRunResponseSchema: Schema<DescribeCanariesLastRunResponse> =
  s.object<DescribeCanariesLastRunResponse>(
    {
      canariesLastRun: s.optional(s.array(s.lazy(() => canaryLastRunSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        canariesLastRun: "CanariesLastRun",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
