import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { healthEventSchema, type HealthEvent } from "./health-event.js";

export type ListHealthEventsOutput = {
  /** A list of health events. */
  healthEvents: HealthEvent[];
  /** The token for the next set of results. You receive this token from a previous call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHealthEventsOutputSchema: Schema<ListHealthEventsOutput> = s.object<ListHealthEventsOutput>(
  {
    healthEvents: s.array(s.lazy(() => healthEventSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      healthEvents: "HealthEvents",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
