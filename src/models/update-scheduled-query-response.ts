import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import {
  lastExecutionStatusUpdateScheduledQueryResponseSchema,
  type LastExecutionStatusUpdateScheduledQueryResponse,
} from "./last-execution-status-update-scheduled-query-response.js";
import {
  queryLanguageUpdateScheduledQueryResponseSchema,
  type QueryLanguageUpdateScheduledQueryResponse,
} from "./query-language-update-scheduled-query-response.js";
import {
  scheduleTypeUpdateScheduledQueryResponseSchema,
  type ScheduleTypeUpdateScheduledQueryResponse,
} from "./schedule-type-update-scheduled-query-response.js";
import {
  stateUpdateScheduledQueryResponseSchema,
  type StateUpdateScheduledQueryResponse,
} from "./state-update-scheduled-query-response.js";

export type UpdateScheduledQueryResponse = {
  /** The ARN of the updated scheduled query. */
  scheduledQueryArn?: string;
  /** The name of the updated scheduled query. */
  name?: string;
  /** The description of the updated scheduled query. */
  description?: string;
  /** The query language of the updated scheduled query. */
  queryLanguage?: QueryLanguageUpdateScheduledQueryResponse;
  /** The query string of the updated scheduled query. */
  queryString?: string;
  /** The log groups queried by the updated scheduled query. */
  logGroupIdentifiers?: string[];
  /** The cron expression of the updated scheduled query. */
  scheduleExpression?: string;
  /** The timezone of the updated scheduled query. */
  timezone?: string;
  /** The time offset of the updated scheduled query. */
  startTimeOffset?: number;
  /** The end time offset in seconds of the updated scheduled query. */
  endTimeOffset?: number;
  destinationConfiguration?: DestinationConfiguration;
  /** The state of the updated scheduled query. */
  state?: StateUpdateScheduledQueryResponse;
  /** The schedule type of the updated scheduled query. */
  scheduleType?: ScheduleTypeUpdateScheduledQueryResponse;
  /** The timestamp when the updated scheduled query was last executed. */
  lastTriggeredTime?: number;
  /** The status of the most recent execution of the updated scheduled query. */
  lastExecutionStatus?: LastExecutionStatusUpdateScheduledQueryResponse;
  /** The start time of the updated scheduled query. */
  scheduleStartTime?: number;
  /** The end time of the updated scheduled query. */
  scheduleEndTime?: number;
  /** The execution role ARN of the updated scheduled query. */
  executionRoleArn?: string;
  /** The timestamp when the scheduled query was originally created. */
  creationTime?: number;
  /** The timestamp when the scheduled query was last updated. */
  lastUpdatedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScheduledQueryResponseSchema: Schema<UpdateScheduledQueryResponse> =
  s.object<UpdateScheduledQueryResponse>(
    {
      scheduledQueryArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      queryLanguage: s.optional(s.lazy(() => queryLanguageUpdateScheduledQueryResponseSchema)),
      queryString: s.optional(s.string()),
      logGroupIdentifiers: s.optional(s.array(s.string())),
      scheduleExpression: s.optional(s.string()),
      timezone: s.optional(s.string()),
      startTimeOffset: s.optional(s.int()),
      endTimeOffset: s.optional(s.int()),
      destinationConfiguration: s.optional(s.lazy(() => destinationConfigurationSchema)),
      state: s.optional(s.lazy(() => stateUpdateScheduledQueryResponseSchema)),
      scheduleType: s.optional(s.lazy(() => scheduleTypeUpdateScheduledQueryResponseSchema)),
      lastTriggeredTime: s.optional(s.int()),
      lastExecutionStatus: s.optional(s.lazy(() => lastExecutionStatusUpdateScheduledQueryResponseSchema)),
      scheduleStartTime: s.optional(s.int()),
      scheduleEndTime: s.optional(s.int()),
      executionRoleArn: s.optional(s.string()),
      creationTime: s.optional(s.int()),
      lastUpdatedTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
