import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { groupSummarySchema, type GroupSummary } from "./group-summary.js";

export type ListAssociatedGroupsResponse = {
  /**
   * An array of structures that contain information about the groups that this canary is associated
   * with.
   */
  groups?: GroupSummary[];
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent ListAssociatedGroups operation to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAssociatedGroupsResponseSchema: Schema<ListAssociatedGroupsResponse> =
  s.object<ListAssociatedGroupsResponse>(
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
