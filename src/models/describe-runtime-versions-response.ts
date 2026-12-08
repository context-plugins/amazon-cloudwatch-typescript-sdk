import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { runtimeVersionSchema, type RuntimeVersion } from "./runtime-version.js";

export type DescribeRuntimeVersionsResponse = {
  /** An array of objects that display the details about each Synthetics canary runtime version. */
  runtimeVersions?: RuntimeVersion[];
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent DescribeRuntimeVersions operation to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRuntimeVersionsResponseSchema: Schema<DescribeRuntimeVersionsResponse> =
  s.object<DescribeRuntimeVersionsResponse>(
    {
      runtimeVersions: s.optional(s.array(s.lazy(() => runtimeVersionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        runtimeVersions: "RuntimeVersions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
