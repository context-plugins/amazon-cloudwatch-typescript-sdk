import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processorSchema, type Processor } from "./processor.js";

export type TestTransformerRequest = {
  /**
   * This structure contains the configuration of this log transformer that you want to test. A log
   * transformer is an array of processors, where each processor applies one type of transformation
   * to the log events that are ingested.
   */
  transformerConfig: Processor[];
  /** An array of the raw log events that you want to use to test this transformer. */
  logEventMessages: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testTransformerRequestSchema: Schema<TestTransformerRequest> = s.object<TestTransformerRequest>(
  {
    transformerConfig: s.array(s.lazy(() => processorSchema)),
    logEventMessages: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
