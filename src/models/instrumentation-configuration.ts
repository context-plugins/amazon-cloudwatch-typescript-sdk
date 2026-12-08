import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captureConfigurationSchema, type CaptureConfiguration } from "./capture-configuration.js";
import {
  instrumentationTypeVariantFhrqtpSchema,
  type InstrumentationTypeVariantFhrqtp,
} from "./instrumentation-type-variant-fhrqtp.js";
import { locationSchema, type Location } from "./location.js";

export type InstrumentationConfiguration = {
  /** The type of instrumentation for this configuration. */
  instrumentationType: InstrumentationTypeVariantFhrqtp;
  /** The service that this instrumentation configuration targets. */
  service: string;
  /** The environment where the service is running. */
  environment: string;
  /** The telemetry signal type for this instrumentation configuration. @default "SNAPSHOT" */
  signalType?: "SNAPSHOT";
  /** Exactly one member is set. */
  location: Location;
  /**
   * The stable hash derived from the location that uniquely identifies this instrumentation point
   * within the service and environment.
   */
  locationHash: string;
  /** An optional short description of the instrumentation configuration. */
  description?: string;
  /** The timestamp when this configuration expires. */
  expiresAt?: string;
  /** Client-side filters that determine which instances apply this instrumentation. */
  attributeFilters?: string[];
  /** Exactly one member is set. */
  captureConfiguration: CaptureConfiguration;
  /** The timestamp when this instrumentation configuration was created. */
  createdAt: string;
  /** ARN for the instrumentation configuration */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instrumentationConfigurationSchema: Schema<InstrumentationConfiguration> =
  s.object<InstrumentationConfiguration>(
    {
      instrumentationType: instrumentationTypeVariantFhrqtpSchema,
      service: s.string(),
      environment: s.string(),
      signalType: s.defaulted(s.literal("SNAPSHOT"), "SNAPSHOT"),
      location: locationSchema,
      locationHash: s.string(),
      description: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
      attributeFilters: s.optional(s.array(s.string())),
      captureConfiguration: captureConfigurationSchema,
      createdAt: s.string(),
      arn: s.string(),
      _keysMap: {
        instrumentationType: "InstrumentationType",
        service: "Service",
        environment: "Environment",
        signalType: "SignalType",
        location: "Location",
        locationHash: "LocationHash",
        description: "Description",
        expiresAt: "ExpiresAt",
        attributeFilters: "AttributeFilters",
        captureConfiguration: "CaptureConfiguration",
        createdAt: "CreatedAt",
        arn: "ARN",
      },
    },
    { additionalProperties: s.json() },
  );
