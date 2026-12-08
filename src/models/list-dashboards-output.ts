import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dashboardEntrySchema, type DashboardEntry } from "./dashboard-entry.js";

export type ListDashboardsOutput = {
  /** The list of matching dashboards. */
  dashboardEntries?: DashboardEntry[];
  /** The token that marks the start of the next batch of returned results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listDashboardsOutputSchema: Schema<ListDashboardsOutput> = s.object<ListDashboardsOutput>(
  {
    dashboardEntries: s.optional(s.array(s.lazy(() => dashboardEntrySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      dashboardEntries: "DashboardEntries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
