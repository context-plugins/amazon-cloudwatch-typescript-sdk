import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSummarySchema, type GroupSummary } from "./group-summary.js";

export type ListGroupsResponse = {
  /** An array of structures that each contain information about one group. */
  groups?: GroupSummary[];
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent ListGroups operation to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupsResponseSchema: Schema<ListGroupsResponse> = s.object<ListGroupsResponse>(
  {
    groups: s.optional(s.array(s.lazy(() => groupSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      groups: "Groups",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
