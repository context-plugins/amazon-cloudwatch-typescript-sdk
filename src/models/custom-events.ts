import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CustomEvents = {
  /**
   * Specifies whether this app monitor allows the web client to define and send custom events. The
   * default is for custom events to be DISABLED.
   */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const customEventsSchema: Schema<CustomEvents> = s.object<CustomEvents>(
  {
    status: s.optional(s.string()),
    _keysMap: {
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
