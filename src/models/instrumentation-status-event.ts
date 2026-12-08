import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorCauseSchema, type ErrorCause } from "./error-cause.js";

export type InstrumentationStatusEvent = {
  /** The time when the status was reported, rounded to the nearest minute. */
  time: string;
  /** The error cause when the status is ERROR. */
  errorCause?: ErrorCause;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instrumentationStatusEventSchema: Schema<InstrumentationStatusEvent> =
  s.object<InstrumentationStatusEvent>(
    {
      time: s.string(),
      errorCause: s.optional(s.lazy(() => errorCauseSchema)),
      _keysMap: {
        time: "Time",
        errorCause: "ErrorCause",
      },
    },
    { additionalProperties: s.json() },
  );
