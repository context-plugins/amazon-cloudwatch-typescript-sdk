import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transformedLogRecordSchema, type TransformedLogRecord } from "./transformed-log-record.js";

export type TestTransformerResponse = {
  /**
   * An array where each member of the array includes both the original version and the transformed
   * version of one of the log events that you input.
   */
  transformedLogs?: TransformedLogRecord[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testTransformerResponseSchema: Schema<TestTransformerResponse> =
  s.object<TestTransformerResponse>(
    {
      transformedLogs: s.optional(s.array(s.lazy(() => transformedLogRecordSchema))),
    },
    { additionalProperties: s.json() },
  );
