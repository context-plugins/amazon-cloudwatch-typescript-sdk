import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instrumentationStatusEventSchema,
  type InstrumentationStatusEvent,
} from "./instrumentation-status-event.js";
import { locationSchema, type Location } from "./location.js";
import {
  statusGetInstrumentationConfigurationStatusResponseSchema,
  type StatusGetInstrumentationConfigurationStatusResponse,
} from "./status-get-instrumentation-configuration-status-response.js";

export type GetInstrumentationConfigurationStatusResponse = {
  /** The service name echoed from the request. */
  service: string;
  /** The environment echoed from the request. */
  environment: string;
  /** The telemetry signal type echoed from the request. @default "SNAPSHOT" */
  signalType?: "SNAPSHOT";
  /** Exactly one member is set. */
  location: Location;
  /** The status that was queried. If not specified in the request, this is ACTIVE. */
  status: StatusGetInstrumentationConfigurationStatusResponse;
  /**
   * The list of status events within the requested time window, sorted with the most recent first.
   * Error events include an error cause.
   */
  events: InstrumentationStatusEvent[];
  /** Pagination token to continue retrieving status events. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstrumentationConfigurationStatusResponseSchema: Schema<GetInstrumentationConfigurationStatusResponse> =
  s.object<GetInstrumentationConfigurationStatusResponse>(
    {
      service: s.string(),
      environment: s.string(),
      signalType: s.defaulted(s.literal("SNAPSHOT"), "SNAPSHOT"),
      location: locationSchema,
      status: statusGetInstrumentationConfigurationStatusResponseSchema,
      events: s.array(s.lazy(() => instrumentationStatusEventSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        service: "Service",
        environment: "Environment",
        signalType: "SignalType",
        location: "Location",
        status: "Status",
        events: "Events",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
