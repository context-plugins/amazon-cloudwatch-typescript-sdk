import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { canarySchema, type Canary } from "./canary.js";

export type DescribeCanariesResponse = {
  /** Returns an array. Each item in the array contains the full information about one canary. */
  canaries?: Canary[];
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent DescribeCanaries operation to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCanariesResponseSchema: Schema<DescribeCanariesResponse> =
  s.object<DescribeCanariesResponse>(
    {
      canaries: s.optional(s.array(s.lazy(() => canarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        canaries: "Canaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
