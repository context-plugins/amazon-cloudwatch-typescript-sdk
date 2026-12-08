import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processorSchema, type Processor } from "./processor.js";

export type PutTransformerRequest = {
  /** Specify either the name or ARN of the log group to create the transformer for. */
  logGroupIdentifier: string;
  /**
   * This structure contains the configuration of this log transformer. A log transformer is an
   * array of processors, where each processor applies one type of transformation to the log events
   * that are ingested.
   */
  transformerConfig: Processor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putTransformerRequestSchema: Schema<PutTransformerRequest> = s.object<PutTransformerRequest>(
  {
    logGroupIdentifier: s.string(),
    transformerConfig: s.array(s.lazy(() => processorSchema)),
  },
  { additionalProperties: s.json() },
);
