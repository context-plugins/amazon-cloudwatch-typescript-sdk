import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { destinationTypeSchema, type DestinationType } from "./destination-type.js";
import {
  statusScheduledQueryDestinationSchema,
  type StatusScheduledQueryDestination,
} from "./status-scheduled-query-destination.js";

export type ScheduledQueryDestination = {
  /** The type of destination for query results. */
  destinationType?: DestinationType;
  /** The identifier for the destination where results are delivered. */
  destinationIdentifier?: string;
  /** The processing status of the destination delivery. */
  status?: StatusScheduledQueryDestination;
  /** The identifier of the processed result at the destination. */
  processedIdentifier?: string;
  /** Error message if destination processing failed. */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scheduledQueryDestinationSchema: Schema<ScheduledQueryDestination> =
  s.object<ScheduledQueryDestination>(
    {
      destinationType: s.optional(s.lazy(() => destinationTypeSchema)),
      destinationIdentifier: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusScheduledQueryDestinationSchema)),
      processedIdentifier: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
