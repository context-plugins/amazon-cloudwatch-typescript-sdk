import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { monitorSchema, type Monitor } from "./monitor.js";

export type ListMonitorsOutput = {
  /** A list of monitors. */
  monitors: Monitor[];
  /** The token for the next set of results. You receive this token from a previous call. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listMonitorsOutputSchema: Schema<ListMonitorsOutput> = s.object<ListMonitorsOutput>(
  {
    monitors: s.array(s.lazy(() => monitorSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      monitors: "Monitors",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
