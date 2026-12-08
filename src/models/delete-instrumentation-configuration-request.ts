import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instrumentationTypeDeleteInstrumentationConfigurationRequestSchema,
  type InstrumentationTypeDeleteInstrumentationConfigurationRequest,
} from "./instrumentation-type-delete-instrumentation-configuration-request.js";
import { locationIdentifierSchema, type LocationIdentifier } from "./location-identifier.js";

export type DeleteInstrumentationConfigurationRequest = {
  /**
   * Type of instrumentation configuration (BREAKPOINT or PROBE). Required to identify the
   * configuration to delete.
   */
  instrumentationType: InstrumentationTypeDeleteInstrumentationConfigurationRequest;
  /** Service name for the instrumentation configuration. */
  service: string;
  /** Environment name for the instrumentation configuration. */
  environment: string;
  /** Signal type for the instrumentation configuration. @default "SNAPSHOT" */
  signalType?: "SNAPSHOT";
  /** Exactly one member is set. */
  locationIdentifier: LocationIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteInstrumentationConfigurationRequestSchema: Schema<DeleteInstrumentationConfigurationRequest> =
  s.object<DeleteInstrumentationConfigurationRequest>(
    {
      instrumentationType: instrumentationTypeDeleteInstrumentationConfigurationRequestSchema,
      service: s.string(),
      environment: s.string(),
      signalType: s.defaulted(s.literal("SNAPSHOT"), "SNAPSHOT"),
      locationIdentifier: locationIdentifierSchema,
      _keysMap: {
        instrumentationType: "InstrumentationType",
        service: "Service",
        environment: "Environment",
        signalType: "SignalType",
        locationIdentifier: "LocationIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
