import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { failedReasonSchema, type FailedReason } from "./failed-reason.js";
import {
  instrumentationTypeUnprocessedStatusEventSchema,
  type InstrumentationTypeUnprocessedStatusEvent,
} from "./instrumentation-type-unprocessed-status-event.js";
import {
  statusUnprocessedStatusEventSchema,
  type StatusUnprocessedStatusEvent,
} from "./status-unprocessed-status-event.js";

export type UnprocessedStatusEvent = {
  /** The type of instrumentation configuration for the unprocessed status event. */
  instrumentationType: InstrumentationTypeUnprocessedStatusEvent;
  /** The telemetry signal type for the unprocessed status event. @default "SNAPSHOT" */
  signalType?: "SNAPSHOT";
  /** The stable hash of the instrumentation location for the unprocessed event. */
  locationHash: string;
  /** The status that failed to be processed. */
  status: StatusUnprocessedStatusEvent;
  /** The timestamp of the status event that failed to be processed. */
  time: string;
  /**
   * The reason why this status event could not be processed, such as throttling or validation
   * errors.
   */
  failedReason: FailedReason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unprocessedStatusEventSchema: Schema<UnprocessedStatusEvent> = s.object<UnprocessedStatusEvent>(
  {
    instrumentationType: instrumentationTypeUnprocessedStatusEventSchema,
    signalType: s.defaulted(s.literal("SNAPSHOT"), "SNAPSHOT"),
    locationHash: s.string(),
    status: statusUnprocessedStatusEventSchema,
    time: s.string(),
    failedReason: failedReasonSchema,
    _keysMap: {
      instrumentationType: "InstrumentationType",
      signalType: "SignalType",
      locationHash: "LocationHash",
      status: "Status",
      time: "Time",
      failedReason: "FailedReason",
    },
  },
  { additionalProperties: s.json() },
);
