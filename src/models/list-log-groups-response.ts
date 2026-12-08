import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logGroupSummarySchema, type LogGroupSummary } from "./log-group-summary.js";

export type ListLogGroupsResponse = {
  /** An array of structures, where each structure contains the information about one log group. */
  logGroups?: LogGroupSummary[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogGroupsResponseSchema: Schema<ListLogGroupsResponse> = s.object<ListLogGroupsResponse>(
  {
    logGroups: s.optional(s.array(s.lazy(() => logGroupSummarySchema))),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
