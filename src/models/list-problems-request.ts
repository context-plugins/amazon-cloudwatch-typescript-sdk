import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  visibilityListProblemsRequestSchema,
  type VisibilityListProblemsRequest,
} from "./visibility-list-problems-request.js";

export type ListProblemsRequest = {
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** The name of the resource group. */
  resourceGroupName?: string;
  /**
   * The time when the problem was detected, in epoch seconds. If you don't specify a time frame for
   * the request, problems within the past seven days are returned.
   */
  startTime?: Date;
  /**
   * The time when the problem ended, in epoch seconds. If not specified, problems within the past
   * seven days are returned.
   */
  endTime?: Date;
  /**
   * The maximum number of results to return in a single call. To retrieve the remaining results,
   * make another call with the returned NextToken value.
   */
  maxResults?: number;
  /** The token to request the next page of results. */
  nextToken?: string;
  /** The name of the component. */
  componentName?: string;
  /**
   * Specifies whether or not you can view the problem. If not specified, visible and ignored
   * problems are returned.
   */
  visibility?: VisibilityListProblemsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listProblemsRequestSchema: Schema<ListProblemsRequest> = s.object<ListProblemsRequest>(
  {
    accountId: s.optional(s.string()),
    resourceGroupName: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    componentName: s.optional(s.string()),
    visibility: s.optional(s.lazy(() => visibilityListProblemsRequestSchema)),
    _keysMap: {
      accountId: "AccountId",
      resourceGroupName: "ResourceGroupName",
      startTime: "StartTime",
      endTime: "EndTime",
      maxResults: "MaxResults",
      nextToken: "NextToken",
      componentName: "ComponentName",
      visibility: "Visibility",
    },
  },
  { additionalProperties: s.json() },
);
