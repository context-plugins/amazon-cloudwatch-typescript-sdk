import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captureConfigurationSchema, type CaptureConfiguration } from "./capture-configuration.js";
import {
  instrumentationTypeCreateInstrumentationConfigurationResponseSchema,
  type InstrumentationTypeCreateInstrumentationConfigurationResponse,
} from "./instrumentation-type-create-instrumentation-configuration-response.js";
import { locationSchema, type Location } from "./location.js";

export type CreateInstrumentationConfigurationResponse = {
  /** The type of instrumentation that was created, echoed from the request. */
  instrumentationType: InstrumentationTypeCreateInstrumentationConfigurationResponse;
  /** The service name for the instrumentation configuration, echoed from the request. */
  service: string;
  /** The environment for the instrumentation configuration, echoed from the request. */
  environment: string;
  /**
   * The telemetry signal type for the instrumentation configuration, echoed from the request.
   *
   * @default "SNAPSHOT"
   */
  signalType?: "SNAPSHOT";
  /** Exactly one member is set. */
  location: Location;
  /**
   * A stable hash computed from the location that uniquely identifies this instrumentation point
   * within the service, environment, and signal type.
   */
  locationHash: string;
  /** The optional description that was stored with the instrumentation configuration. */
  description?: string;
  /**
   * The timestamp after which this configuration is no longer served to clients. Present only for
   * BREAKPOINT configurations; PROBE configurations do not expire.
   */
  expiresAt?: string;
  /**
   * The attribute filters returned with the configuration so SDKs can perform client-side
   * targeting.
   */
  attributeFilters?: string[];
  /** Exactly one member is set. */
  captureConfiguration: CaptureConfiguration;
  /** The server-generated creation timestamp for this instrumentation configuration. */
  createdAt: string;
  /** ARN for the created instrumentation configuration */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstrumentationConfigurationResponseSchema: Schema<CreateInstrumentationConfigurationResponse> =
  s.object<CreateInstrumentationConfigurationResponse>(
    {
      instrumentationType: instrumentationTypeCreateInstrumentationConfigurationResponseSchema,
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
