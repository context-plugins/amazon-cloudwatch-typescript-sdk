import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  destinationConfigurationSchema,
  type DestinationConfiguration,
} from "./destination-configuration.js";
import {
  lastExecutionStatusScheduledQuerySummarySchema,
  type LastExecutionStatusScheduledQuerySummary,
} from "./last-execution-status-scheduled-query-summary.js";
import { scheduleTypeSchema, type ScheduleType } from "./schedule-type.js";
import { stateVariantCuirjmSchema, type StateVariantCuirjm } from "./state-variant-cuirjm.js";

export type ScheduledQuerySummary = {
  /** The ARN of the scheduled query. */
  scheduledQueryArn?: string;
  /** The name of the scheduled query. */
  name?: string;
  /** The current state of the scheduled query. */
  state?: StateVariantCuirjm;
  /**
   * The schedule type of the scheduled query. Valid values are CUSTOMER_MANAGED and AWS_MANAGED.
   */
  scheduleType?: ScheduleType;
  /** The timestamp when the scheduled query was last executed. */
  lastTriggeredTime?: number;
  /** The status of the most recent execution. */
  lastExecutionStatus?: LastExecutionStatusScheduledQuerySummary;
  /** The cron expression that defines when the scheduled query runs. */
  scheduleExpression?: string;
  /** The timezone used for evaluating the schedule expression. */
  timezone?: string;
  destinationConfiguration?: DestinationConfiguration;
  /** The timestamp when the scheduled query was created. */
  creationTime?: number;
  /** The timestamp when the scheduled query was last updated. */
  lastUpdatedTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledQuerySummarySchema: Schema<ScheduledQuerySummary> = s.object<ScheduledQuerySummary>(
  {
    scheduledQueryArn: s.optional(s.string()),
    name: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateVariantCuirjmSchema)),
    scheduleType: s.optional(s.lazy(() => scheduleTypeSchema)),
    lastTriggeredTime: s.optional(s.int()),
    lastExecutionStatus: s.optional(s.lazy(() => lastExecutionStatusScheduledQuerySummarySchema)),
    scheduleExpression: s.optional(s.string()),
    timezone: s.optional(s.string()),
    destinationConfiguration: s.optional(s.lazy(() => destinationConfigurationSchema)),
    creationTime: s.optional(s.int()),
    lastUpdatedTime: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
