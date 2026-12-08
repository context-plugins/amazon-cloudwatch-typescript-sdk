import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processorSchema, type Processor } from "./processor.js";

export type GetTransformerResponse = {
  /** The ARN of the log group that you specified in your request. */
  logGroupIdentifier?: string;
  /**
   * The creation time of the transformer, expressed as the number of milliseconds after Jan 1, 1970
   * 00:00:00 UTC.
   */
  creationTime?: number;
  /**
   * The date and time when this transformer was most recently modified, expressed as the number of
   * milliseconds after Jan 1, 1970 00:00:00 UTC.
   */
  lastModifiedTime?: number;
  /** This sructure contains the configuration of the requested transformer. */
  transformerConfig?: Processor[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTransformerResponseSchema: Schema<GetTransformerResponse> = s.object<GetTransformerResponse>(
  {
    logGroupIdentifier: s.optional(s.string()),
    creationTime: s.optional(s.int()),
    lastModifiedTime: s.optional(s.int()),
    transformerConfig: s.optional(s.array(s.lazy(() => processorSchema))),
  },
  { additionalProperties: s.json() },
);
