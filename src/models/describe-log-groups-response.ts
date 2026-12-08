import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logGroupSchema, type LogGroup } from "./log-group.js";

export type DescribeLogGroupsResponse = {
  /** An array of structures, where each structure contains the information about one log group. */
  logGroups?: LogGroup[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLogGroupsResponseSchema: Schema<DescribeLogGroupsResponse> =
  s.object<DescribeLogGroupsResponse>(
    {
      logGroups: s.optional(s.array(s.lazy(() => logGroupSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
