import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListGroupResourcesResponse = {
  /** An array of ARNs. These ARNs are for the canaries that are associated with the group. */
  resources?: string[];
  /**
   * A token that indicates that there is more data available. You can use this token in a
   * subsequent ListGroupResources operation to retrieve the next set of results.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listGroupResourcesResponseSchema: Schema<ListGroupResourcesResponse> =
  s.object<ListGroupResourcesResponse>(
    {
      resources: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resources: "Resources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
