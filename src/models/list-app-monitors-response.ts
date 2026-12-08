import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { appMonitorSummarySchema, type AppMonitorSummary } from "./app-monitor-summary.js";

export type ListAppMonitorsResponse = {
  /** A token that you can use in a subsequent operation to retrieve the next set of results. */
  nextToken?: string;
  /** An array of structures that contain information about the returned app monitors. */
  appMonitorSummaries?: AppMonitorSummary[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAppMonitorsResponseSchema: Schema<ListAppMonitorsResponse> =
  s.object<ListAppMonitorsResponse>(
    {
      nextToken: s.optional(s.string()),
      appMonitorSummaries: s.optional(s.array(s.lazy(() => appMonitorSummarySchema))),
      _keysMap: {
        nextToken: "NextToken",
        appMonitorSummaries: "AppMonitorSummaries",
      },
    },
    { additionalProperties: s.json() },
  );
