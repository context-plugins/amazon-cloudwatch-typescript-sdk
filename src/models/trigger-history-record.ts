import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executionStatusTriggerHistoryRecordSchema,
  type ExecutionStatusTriggerHistoryRecord,
} from "./execution-status-trigger-history-record.js";
import {
  scheduledQueryDestinationSchema,
  type ScheduledQueryDestination,
} from "./scheduled-query-destination.js";

export type TriggerHistoryRecord = {
  /** The unique identifier for this query execution. */
  queryId?: string;
  /** The execution status of the scheduled query run. */
  executionStatus?: ExecutionStatusTriggerHistoryRecord;
  /** The timestamp when the scheduled query execution was triggered. */
  triggeredTimestamp?: number;
  /** Error message if the query execution failed. */
  errorMessage?: string;
  /** Information about destination processing for this query execution. */
  destinations?: ScheduledQueryDestination[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerHistoryRecordSchema: Schema<TriggerHistoryRecord> = s.object<TriggerHistoryRecord>(
  {
    queryId: s.optional(s.string()),
    executionStatus: s.optional(s.lazy(() => executionStatusTriggerHistoryRecordSchema)),
    triggeredTimestamp: s.optional(s.int()),
    errorMessage: s.optional(s.string()),
    destinations: s.optional(s.array(s.lazy(() => scheduledQueryDestinationSchema))),
  },
  { additionalProperties: s.json() },
);
