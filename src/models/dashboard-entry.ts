import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DashboardEntry = {
  /** The name of the dashboard. */
  dashboardName?: string;
  /** The Amazon Resource Name (ARN) of the dashboard. */
  dashboardArn?: string;
  /**
   * The time stamp of when the dashboard was last modified, either by an API call or through the
   * console. This number is expressed as the number of milliseconds since Jan 1, 1970 00:00:00 UTC.
   */
  lastModified?: Date;
  /** The size of the dashboard, in bytes. */
  size?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dashboardEntrySchema: Schema<DashboardEntry> = s.object<DashboardEntry>(
  {
    dashboardName: s.optional(s.string()),
    dashboardArn: s.optional(s.string()),
    lastModified: s.optional(s.dateTime()),
    size: s.optional(s.int()),
    _keysMap: {
      dashboardName: "DashboardName",
      dashboardArn: "DashboardArn",
      lastModified: "LastModified",
      size: "Size",
    },
  },
  { additionalProperties: s.json() },
);
