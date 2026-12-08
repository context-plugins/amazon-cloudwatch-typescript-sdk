import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetLogObjectRequest = {
  /**
   * A boolean flag that indicates whether to unmask sensitive log data. When set to true, any
   * masked or redacted data in the log object will be displayed in its original form. Default is
   * false.
   */
  unmask?: boolean;
  /**
   * A pointer to the specific log object to retrieve. This is a required parameter that uniquely
   * identifies the log object within CloudWatch Logs. The pointer is typically obtained from a
   * previous query or filter operation.
   */
  logObjectPointer: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getLogObjectRequestSchema: Schema<GetLogObjectRequest> = s.object<GetLogObjectRequest>(
  {
    unmask: s.optional(s.boolean()),
    logObjectPointer: s.string(),
  },
  { additionalProperties: s.json() },
);
