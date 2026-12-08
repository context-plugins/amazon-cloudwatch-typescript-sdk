import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AppMonitorDetails = {
  /** The name of the app monitor. */
  name?: string;
  /** The unique ID of the app monitor. */
  id?: string;
  /** The version of the app monitor. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appMonitorDetailsSchema: Schema<AppMonitorDetails> = s.object<AppMonitorDetails>(
  {
    name: s.optional(s.string()),
    id: s.optional(s.string()),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
