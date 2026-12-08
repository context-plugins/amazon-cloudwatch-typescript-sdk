import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instrumentationConfigurationWithoutServiceEnvSchema,
  type InstrumentationConfigurationWithoutServiceEnv,
} from "./instrumentation-configuration-without-service-env.js";

export type InstrumentationConfigurationsPage = {
  /** The service name associated with the returned configurations. */
  service: string;
  /** The environment associated with the returned configurations. */
  environment: string;
  /** Indicates whether there are configuration changes since the provided SyncedAt timestamp. */
  changed: boolean;
  /**
   * The current set of active instrumentation configurations for the service and environment. Items
   * omit service and environment because they are provided in the request.
   */
  latestConfigurations?: InstrumentationConfigurationWithoutServiceEnv[];
  /** The server timestamp to supply on the next sync call. */
  syncedAt: string;
  /**
   * The suggested number of seconds to wait before the next sync request. This is at least 60
   * seconds to prevent excessive polling.
   */
  syncInterval: number;
  /** Pagination token to continue listing configurations when more results are available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instrumentationConfigurationsPageSchema: Schema<InstrumentationConfigurationsPage> =
  s.object<InstrumentationConfigurationsPage>(
    {
      service: s.string(),
      environment: s.string(),
      changed: s.boolean(),
      latestConfigurations: s.optional(
        s.array(s.lazy(() => instrumentationConfigurationWithoutServiceEnvSchema)),
      ),
      syncedAt: s.string(),
      syncInterval: s.int(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        service: "Service",
        environment: "Environment",
        changed: "Changed",
        latestConfigurations: "LatestConfigurations",
        syncedAt: "SyncedAt",
        syncInterval: "SyncInterval",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
