import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { configurationEventSchema, type ConfigurationEvent } from "./configuration-event.js";

export type ListConfigurationHistoryResponse = {
  /** The list of configuration events and their corresponding details. */
  eventList?: ConfigurationEvent[];
  /**
   * The NextToken value to include in a future ListConfigurationHistory request. When the results
   * of a ListConfigurationHistory request exceed MaxResults, this value can be used to retrieve the
   * next page of results. This value is null when there are no more results to return.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listConfigurationHistoryResponseSchema: Schema<ListConfigurationHistoryResponse> =
  s.object<ListConfigurationHistoryResponse>(
    {
      eventList: s.optional(s.array(s.lazy(() => configurationEventSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        eventList: "EventList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
