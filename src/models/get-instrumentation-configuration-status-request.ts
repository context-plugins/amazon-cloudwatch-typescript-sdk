import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instrumentationTypeVariantDgqviuSchema,
  type InstrumentationTypeVariantDgqviu,
} from "./instrumentation-type-variant-dgqviu.js";
import { locationIdentifierSchema, type LocationIdentifier } from "./location-identifier.js";
import {
  statusGetInstrumentationConfigurationStatusRequestSchema,
  type StatusGetInstrumentationConfigurationStatusRequest,
} from "./status-get-instrumentation-configuration-status-request.js";

export type GetInstrumentationConfigurationStatusRequest = {
  /**
   * Type of instrumentation configuration (BREAKPOINT or PROBE). Required to identify the
   * configuration to retrieve.
   */
  instrumentationType: InstrumentationTypeVariantDgqviu;
  /** Service name for the instrumentation configuration. */
  service: string;
  /** Environment name for the instrumentation configuration. */
  environment: string;
  /** Signal type for the instrumentation configuration. @default "SNAPSHOT" */
  signalType?: "SNAPSHOT";
  /** Exactly one member is set. */
  locationIdentifier: LocationIdentifier;
  /** The single status to query for. If omitted, only ACTIVE status events are returned. */
  status?: StatusGetInstrumentationConfigurationStatusRequest;
  /**
   * The start of the time range to retrieve status events for. StartTime and EndTime must both be
   * provided together or both be omitted. When both are omitted, the time range defaults to the
   * last hour.
   */
  startTime?: string;
  /**
   * The end of the time range to retrieve status events for. StartTime and EndTime must both be
   * provided together or both be omitted. When both are omitted, the time range defaults to the
   * last hour.
   */
  endTime?: string;
  /** The maximum number of status events to return in one call. The default is 60. */
  maxResults?: number;
  /** Use the token returned by a previous call to retrieve the next page of status events. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstrumentationConfigurationStatusRequestSchema: Schema<GetInstrumentationConfigurationStatusRequest> =
  s.object<GetInstrumentationConfigurationStatusRequest>(
    {
      instrumentationType: instrumentationTypeVariantDgqviuSchema,
      service: s.string(),
      environment: s.string(),
      signalType: s.defaulted(s.literal("SNAPSHOT"), "SNAPSHOT"),
      locationIdentifier: locationIdentifierSchema,
      status: s.optional(s.lazy(() => statusGetInstrumentationConfigurationStatusRequestSchema)),
      startTime: s.optional(s.string()),
      endTime: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        instrumentationType: "InstrumentationType",
        service: "Service",
        environment: "Environment",
        signalType: "SignalType",
        locationIdentifier: "LocationIdentifier",
        status: "Status",
        startTime: "StartTime",
        endTime: "EndTime",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
