import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import {
  queryLanguageUpdateScheduledQueryRequestSchema,
  type QueryLanguageUpdateScheduledQueryRequest,
} from "./query-language-update-scheduled-query-request.js";
import {
  stateUpdateScheduledQueryRequestSchema,
  type StateUpdateScheduledQueryRequest,
} from "./state-update-scheduled-query-request.js";

export type UpdateScheduledQueryRequest = {
  /** The ARN or name of the scheduled query to update. */
  identifier: string;
  /** An updated description for the scheduled query. */
  description?: string;
  /** The updated query language for the scheduled query. */
  queryLanguage: QueryLanguageUpdateScheduledQueryRequest;
  /** The updated query string to execute. */
  queryString: string;
  /** The updated array of log group names or ARNs to query. */
  logGroupIdentifiers?: string[];
  /** The updated cron expression that defines when the scheduled query runs. */
  scheduleExpression: string;
  /** The updated timezone for evaluating the schedule expression. */
  timezone?: string;
  /** The updated time offset in seconds that defines the lookback period for the query. */
  startTimeOffset?: number;
  /**
   * The updated time offset in seconds that defines the end of the lookback period for the query.
   */
  endTimeOffset?: number;
  destinationConfiguration?: DestinationConfiguration;
  /** The updated start time for the scheduled query in Unix epoch format. */
  scheduleStartTime?: number;
  /** The updated end time for the scheduled query in Unix epoch format. */
  scheduleEndTime?: number;
  /**
   * The updated ARN of the IAM role that grants permissions to execute the query and deliver
   * results.
   */
  executionRoleArn: string;
  /** The updated state of the scheduled query. */
  state?: StateUpdateScheduledQueryRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateScheduledQueryRequestSchema: Schema<UpdateScheduledQueryRequest> =
  s.object<UpdateScheduledQueryRequest>(
    {
      identifier: s.string(),
      description: s.optional(s.string()),
      queryLanguage: queryLanguageUpdateScheduledQueryRequestSchema,
      queryString: s.string(),
      logGroupIdentifiers: s.optional(s.array(s.string())),
      scheduleExpression: s.string(),
      timezone: s.optional(s.string()),
      startTimeOffset: s.optional(s.int()),
      endTimeOffset: s.optional(s.int()),
      destinationConfiguration: s.optional(s.lazy(() => destinationConfigurationSchema)),
      scheduleStartTime: s.optional(s.int()),
      scheduleEndTime: s.optional(s.int()),
      executionRoleArn: s.string(),
      state: s.optional(s.lazy(() => stateUpdateScheduledQueryRequestSchema)),
    },
    { additionalProperties: s.json() },
  );
