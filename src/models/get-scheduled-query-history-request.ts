import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";

export type GetScheduledQueryHistoryRequest = {
  /** The ARN or name of the scheduled query to retrieve history for. */
  identifier: string;
  /** The start time for the history query in Unix epoch format. */
  startTime: number;
  /** The end time for the history query in Unix epoch format. */
  endTime: number;
  /**
   * An array of execution statuses to filter the history results. Only executions with the
   * specified statuses are returned.
   */
  executionStatuses?: ExecutionStatus[];
  /** The maximum number of history records to return. Valid range is 1 to 1000. */
  maxResults?: number;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScheduledQueryHistoryRequestSchema: Schema<GetScheduledQueryHistoryRequest> =
  s.object<GetScheduledQueryHistoryRequest>(
    {
      identifier: s.string(),
      startTime: s.int(),
      endTime: s.int(),
      executionStatuses: s.optional(s.array(s.lazy(() => executionStatusSchema))),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
