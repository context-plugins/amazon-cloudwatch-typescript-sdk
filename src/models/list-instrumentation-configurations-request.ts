import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  instrumentationTypeListInstrumentationConfigurationsRequestSchema,
  type InstrumentationTypeListInstrumentationConfigurationsRequest,
} from "./instrumentation-type-list-instrumentation-configurations-request.js";

export type ListInstrumentationConfigurationsRequest = {
  /** The name of the service to retrieve instrumentation configurations for. */
  service: string;
  /** The environment that the service is running in. */
  environment: string;
  /**
   * Type of instrumentation configuration (BREAKPOINT or PROBE). Required to determine which
   * backing store to query.
   */
  instrumentationType: InstrumentationTypeListInstrumentationConfigurationsRequest;
  /**
   * The timestamp from the last successful sync. When provided, the response returns Changed as
   * false if nothing is new since this time, or returns the latest configurations when changes
   * exist.
   */
  syncedAt?: string;
  /**
   * The maximum number of configurations to return in one call. The default is 50 and the maximum
   * is 100.
   */
  maxResults?: number;
  /** Use the token returned by a previous call to retrieve the next page of configurations. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listInstrumentationConfigurationsRequestSchema: Schema<ListInstrumentationConfigurationsRequest> =
  s.object<ListInstrumentationConfigurationsRequest>(
    {
      service: s.string(),
      environment: s.string(),
      instrumentationType: instrumentationTypeListInstrumentationConfigurationsRequestSchema,
      syncedAt: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        service: "Service",
        environment: "Environment",
        instrumentationType: "InstrumentationType",
        syncedAt: "SyncedAt",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
