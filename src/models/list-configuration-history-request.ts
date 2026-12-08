import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventStatusSchema, type EventStatus } from "./event-status.js";

export type ListConfigurationHistoryRequest = {
  /** Resource group to which the application belongs. */
  resourceGroupName?: string;
  /** The start time of the event. */
  startTime?: Date;
  /** The end time of the event. */
  endTime?: Date;
  /**
   * The status of the configuration update event. Possible values include INFO, WARN, and ERROR.
   */
  eventStatus?: EventStatus;
  /**
   * The maximum number of results returned by ListConfigurationHistory in paginated output. When
   * this parameter is used, ListConfigurationHistory returns only MaxResults in a single page along
   * with a NextToken response element. The remaining results of the initial request can be seen by
   * sending another ListConfigurationHistory request with the returned NextToken value. If this
   * parameter is not used, then ListConfigurationHistory returns all results.
   */
  maxResults?: number;
  /**
   * The NextToken value returned from a previous paginated ListConfigurationHistory request where
   * MaxResults was used and the results exceeded the value of that parameter. Pagination continues
   * from the end of the previous results that returned the NextToken value. This value is null when
   * there are no more results to return.
   */
  nextToken?: string;
  /** The Amazon Web Services account ID for the resource group owner. */
  accountId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfigurationHistoryRequestSchema: Schema<ListConfigurationHistoryRequest> =
  s.object<ListConfigurationHistoryRequest>(
    {
      resourceGroupName: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      eventStatus: s.optional(s.lazy(() => eventStatusSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      accountId: s.optional(s.string()),
      _keysMap: {
        resourceGroupName: "ResourceGroupName",
        startTime: "StartTime",
        endTime: "EndTime",
        eventStatus: "EventStatus",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        accountId: "AccountId",
      },
    },
    { additionalProperties: s.json() },
  );
