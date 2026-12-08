import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instrumentationTypeSchema, type InstrumentationType } from "./instrumentation-type.js";

export type BatchDeleteByResourceArns = {
  /** List of resource ARNs to delete. */
  resourceArns: string[];
  /** Instrumentation type: BREAKPOINT or PROBE. */
  instrumentationType: InstrumentationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteByResourceArnsSchema: Schema<BatchDeleteByResourceArns> =
  s.object<BatchDeleteByResourceArns>(
    {
      resourceArns: s.array(s.string()),
      instrumentationType: instrumentationTypeSchema,
      _keysMap: {
        resourceArns: "ResourceArns",
        instrumentationType: "InstrumentationType",
      },
    },
    { additionalProperties: s.json() },
  );
