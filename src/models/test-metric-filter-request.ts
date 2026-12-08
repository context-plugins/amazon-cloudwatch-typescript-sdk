import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestMetricFilterRequest = {
  filterPattern: string;
  /** The log event messages to test. */
  logEventMessages: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testMetricFilterRequestSchema: Schema<TestMetricFilterRequest> =
  s.object<TestMetricFilterRequest>(
    {
      filterPattern: s.string(),
      logEventMessages: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
