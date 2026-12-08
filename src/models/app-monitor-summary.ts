import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppMonitorSummary = {
  /** The name of this app monitor. */
  name?: string;
  /** The unique ID of this app monitor. */
  id?: string;
  /** The date and time that the app monitor was created. */
  created?: string;
  /** The date and time of the most recent changes to this app monitor's configuration. */
  lastModified?: string;
  /** The current state of this app monitor. */
  state?: string;
  /**
   * The platform type for this app monitor. Valid values are Web for web applications, Android for
   * Android applications, and iOS for IOS applications.
   */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appMonitorSummarySchema: Schema<AppMonitorSummary> = s.object<AppMonitorSummary>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    created: s.optional(s.string()),
    lastModified: s.optional(s.string()),
    state: s.optional(s.string()),
    platform: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      id: "Id",
      created: "Created",
      lastModified: "LastModified",
      state: "State",
      platform: "Platform",
    },
  },
  { additionalProperties: s.json() },
);
