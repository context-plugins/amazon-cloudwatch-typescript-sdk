import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientLocationSchema, type ClientLocation } from "./client-location.js";

export type InternetEventSummary = {
  /** The internally-generated identifier of an internet event. */
  eventId: string;
  /** The Amazon Resource Name (ARN) of the internet event. */
  eventArn: string;
  /** The time when an internet event started. */
  startedAt: string;
  /** The time when an internet event ended. If the event hasn't ended yet, this value is empty. */
  endedAt?: string;
  clientLocation: ClientLocation;
  /** The type of network impairment. */
  eventType: string;
  /** The status of an internet event. */
  eventStatus: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const internetEventSummarySchema: Schema<InternetEventSummary> = s.object<InternetEventSummary>(
  {
    eventId: s.string(),
    eventArn: s.string(),
    startedAt: s.string(),
    endedAt: s.optional(s.string()),
    clientLocation: clientLocationSchema,
    eventType: s.string(),
    eventStatus: s.string(),
    _keysMap: {
      eventId: "EventId",
      eventArn: "EventArn",
      startedAt: "StartedAt",
      endedAt: "EndedAt",
      clientLocation: "ClientLocation",
      eventType: "EventType",
      eventStatus: "EventStatus",
    },
  },
  { additionalProperties: s.json() },
);
