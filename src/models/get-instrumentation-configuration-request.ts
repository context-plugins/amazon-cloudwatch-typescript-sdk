import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instrumentationTypeVariantDgqviuSchema,
  type InstrumentationTypeVariantDgqviu,
} from "./instrumentation-type-variant-dgqviu.js";
import { locationIdentifierSchema, type LocationIdentifier } from "./location-identifier.js";

export type GetInstrumentationConfigurationRequest = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInstrumentationConfigurationRequestSchema: Schema<GetInstrumentationConfigurationRequest> =
  s.object<GetInstrumentationConfigurationRequest>(
    {
      instrumentationType: instrumentationTypeVariantDgqviuSchema,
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
