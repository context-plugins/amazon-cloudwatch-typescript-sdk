import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scheduleTypeListScheduledQueriesRequestSchema,
  type ScheduleTypeListScheduledQueriesRequest,
} from "./schedule-type-list-scheduled-queries-request.js";
import {
  stateListScheduledQueriesRequestSchema,
  type StateListScheduledQueriesRequest,
} from "./state-list-scheduled-queries-request.js";

export type ListScheduledQueriesRequest = {
  /** The maximum number of scheduled queries to return. Valid range is 1 to 1000. */
  maxResults?: number;
  nextToken?: string;
  /**
   * Filter scheduled queries by state. Valid values are ENABLED and DISABLED. If not specified, all
   * scheduled queries are returned.
   */
  state?: StateListScheduledQueriesRequest;
  /**
   * Filter scheduled queries by schedule type. Valid values are CUSTOMER_MANAGED and AWS_MANAGED.
   * If not specified, scheduled queries of all schedule types are returned.
   */
  scheduleType?: ScheduleTypeListScheduledQueriesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listScheduledQueriesRequestSchema: Schema<ListScheduledQueriesRequest> =
  s.object<ListScheduledQueriesRequest>(
    {
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      state: s.optional(s.lazy(() => stateListScheduledQueriesRequestSchema)),
      scheduleType: s.optional(s.lazy(() => scheduleTypeListScheduledQueriesRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
