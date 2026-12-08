import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { triggerHistoryRecordSchema, type TriggerHistoryRecord } from "./trigger-history-record.js";

export type GetScheduledQueryHistoryResponse = {
  /** The name of the scheduled query. */
  name?: string;
  /** The ARN of the scheduled query. */
  scheduledQueryArn?: string;
  /** An array of execution history records for the scheduled query. */
  triggerHistory?: TriggerHistoryRecord[];
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getScheduledQueryHistoryResponseSchema: Schema<GetScheduledQueryHistoryResponse> =
  s.object<GetScheduledQueryHistoryResponse>(
    {
      name: s.optional(s.string()),
      scheduledQueryArn: s.optional(s.string()),
      triggerHistory: s.optional(s.array(s.lazy(() => triggerHistoryRecordSchema))),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
