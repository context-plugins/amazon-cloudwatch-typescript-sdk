import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unprocessedStatusEventSchema, type UnprocessedStatusEvent } from "./unprocessed-status-event.js";

export type ReportInstrumentationConfigurationStatusResponse = {
  /** The service name echoed from the request. */
  service: string;
  /** The environment echoed from the request. */
  environment: string;
  /**
   * Status events that failed to be processed. Each entry includes the configuration identifiers,
   * status, timestamp, and a reason for the failure.
   */
  unprocessedStatusEvents: UnprocessedStatusEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reportInstrumentationConfigurationStatusResponseSchema: Schema<ReportInstrumentationConfigurationStatusResponse> =
  s.object<ReportInstrumentationConfigurationStatusResponse>(
    {
      service: s.string(),
      environment: s.string(),
      unprocessedStatusEvents: s.array(s.lazy(() => unprocessedStatusEventSchema)),
      _keysMap: {
        service: "Service",
        environment: "Environment",
        unprocessedStatusEvents: "UnprocessedStatusEvents",
      },
    },
    { additionalProperties: s.json() },
  );
