import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instrumentationTypeSchema, type InstrumentationType } from "./instrumentation-type.js";

export type BatchDeleteScope = {
  /** Service name for the instrumentation configurations. */
  service: string;
  /** Environment identifier for the instrumentation configurations. */
  environment: string;
  /** Instrumentation type: BREAKPOINT or PROBE. */
  instrumentationType: InstrumentationType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDeleteScopeSchema: Schema<BatchDeleteScope> = s.object<BatchDeleteScope>(
  {
    service: s.string(),
    environment: s.string(),
    instrumentationType: instrumentationTypeSchema,
    _keysMap: {
      service: "Service",
      environment: "Environment",
      instrumentationType: "InstrumentationType",
    },
  },
  { additionalProperties: s.json() },
);
