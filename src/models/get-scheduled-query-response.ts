import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import { lastExecutionStatusSchema, type LastExecutionStatus } from "./last-execution-status.js";
import {
  queryLanguageGetScheduledQueryResponseSchema,
  type QueryLanguageGetScheduledQueryResponse,
} from "./query-language-get-scheduled-query-response.js";
import { scheduleTypeSchema, type ScheduleType } from "./schedule-type.js";
import { stateVariantCuirjmSchema, type StateVariantCuirjm } from "./state-variant-cuirjm.js";

export type GetScheduledQueryResponse = {
  /** The ARN of the scheduled query. */
  scheduledQueryArn?: string;
  /** The name of the scheduled query. */
  name?: string;
  /** The description of the scheduled query. */
  description?: string;
  /** The query language used by the scheduled query. */
  queryLanguage?: QueryLanguageGetScheduledQueryResponse;
  /** The query string executed by the scheduled query. */
  queryString?: string;
  /** The log groups queried by the scheduled query. */
  logGroupIdentifiers?: string[];
  /** The cron expression that defines when the scheduled query runs. */
  scheduleExpression?: string;
  /** The timezone used for evaluating the schedule expression. */
  timezone?: string;
  /** The time offset in seconds that defines the lookback period for the query. */
  startTimeOffset?: number;
  /** The time offset in seconds that defines the end of the lookback period for the query. */
  endTimeOffset?: number;
  destinationConfiguration?: DestinationConfiguration;
  /** The current state of the scheduled query. */
  state?: StateVariantCuirjm;
  /**
   * The schedule type of the scheduled query. Valid values are CUSTOMER_MANAGED and AWS_MANAGED.
   */
  scheduleType?: ScheduleType;
  /** The timestamp when the scheduled query was last executed. */
  lastTriggeredTime?: number;
  /** The status of the most recent execution of the scheduled query. */
  lastExecutionStatus?: LastExecutionStatus;
  /** The start time for the scheduled query in Unix epoch format. */
  scheduleStartTime?: number;
  /** The end time for the scheduled query in Unix epoch format. */
  scheduleEndTime?: number;
  /** The ARN of the IAM role used to execute the query and deliver results. */
  executionRoleArn?: string;
  /** The timestamp when the scheduled query was created. */
  creationTime?: number;
  /** The timestamp when the scheduled query was last updated. */
  lastUpdatedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScheduledQueryResponseSchema: Schema<GetScheduledQueryResponse> =
  s.object<GetScheduledQueryResponse>(
    {
      scheduledQueryArn: s.optional(s.string()),
      name: s.optional(s.string()),
      description: s.optional(s.string()),
      queryLanguage: s.optional(s.lazy(() => queryLanguageGetScheduledQueryResponseSchema)),
      queryString: s.optional(s.string()),
      logGroupIdentifiers: s.optional(s.array(s.string())),
      scheduleExpression: s.optional(s.string()),
      timezone: s.optional(s.string()),
      startTimeOffset: s.optional(s.int()),
      endTimeOffset: s.optional(s.int()),
      destinationConfiguration: s.optional(s.lazy(() => destinationConfigurationSchema)),
      state: s.optional(s.lazy(() => stateVariantCuirjmSchema)),
      scheduleType: s.optional(s.lazy(() => scheduleTypeSchema)),
      lastTriggeredTime: s.optional(s.int()),
      lastExecutionStatus: s.optional(s.lazy(() => lastExecutionStatusSchema)),
      scheduleStartTime: s.optional(s.int()),
      scheduleEndTime: s.optional(s.int()),
      executionRoleArn: s.optional(s.string()),
      creationTime: s.optional(s.int()),
      lastUpdatedTime: s.optional(s.int()),
    },
    { additionalProperties: s.json() },
  );
