import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captureConfigurationSchema, type CaptureConfiguration } from "./capture-configuration.js";
import {
  instrumentationTypeCreateInstrumentationConfigurationRequestSchema,
  type InstrumentationTypeCreateInstrumentationConfigurationRequest,
} from "./instrumentation-type-create-instrumentation-configuration-request.js";
import { locationSchema, type Location } from "./location.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateInstrumentationConfigurationRequest = {
  /** Type of instrumentation: BREAKPOINT (temporary) or PROBE (permanent) */
  instrumentationType: InstrumentationTypeCreateInstrumentationConfigurationRequest;
  /**
   * The name of the service to instrument. This should match the service.name resource attribute
   * reported by the application.
   */
  service: string;
  /**
   * The environment that the service is running in, such as eks:cluster-prod/namespace or
   * ec2:production.
   */
  environment: string;
  /**
   * The telemetry signal type to emit for this instrumentation. The supported value is SNAPSHOT.
   *
   * @default "SNAPSHOT"
   */
  signalType?: "SNAPSHOT";
  /** Exactly one member is set. */
  location: Location;
  /**
   * An optional short description (up to 50 characters) that explains the purpose of this
   * instrumentation.
   */
  description?: string;
  /**
   * For BREAKPOINT: optional, defaults to 24 hours, must be between 5 min and 24 hours. For PROBE:
   * not supported. PROBE configurations are permanent and persist until explicitly deleted.
   */
  expiresAt?: string;
  /**
   * Client-side filters that target specific instances. Each object in the array is AND-matched on
   * its keys, and multiple objects are OR-matched to decide where to apply the instrumentation.
   */
  attributeFilters?: string[];
  /** Exactly one member is set. */
  captureConfiguration: CaptureConfiguration;
  /**
   * An optional list of key-value pairs to associate with the instrumentation configuration. Tags
   * can help you organize and categorize your resources.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstrumentationConfigurationRequestSchema: Schema<CreateInstrumentationConfigurationRequest> =
  s.object<CreateInstrumentationConfigurationRequest>(
    {
      instrumentationType: instrumentationTypeCreateInstrumentationConfigurationRequestSchema,
      service: s.string(),
      environment: s.string(),
      signalType: s.defaulted(s.literal("SNAPSHOT"), "SNAPSHOT"),
      location: locationSchema,
      description: s.optional(s.string()),
      expiresAt: s.optional(s.string()),
      attributeFilters: s.optional(s.array(s.string())),
      captureConfiguration: captureConfigurationSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        instrumentationType: "InstrumentationType",
        service: "Service",
        environment: "Environment",
        signalType: "SignalType",
        location: "Location",
        description: "Description",
        expiresAt: "ExpiresAt",
        attributeFilters: "AttributeFilters",
        captureConfiguration: "CaptureConfiguration",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
