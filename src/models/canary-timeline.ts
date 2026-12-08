import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CanaryTimeline = {
  /** The date and time the canary was created. */
  created?: Date;
  /** The date and time the canary was most recently modified. */
  lastModified?: Date;
  /** The date and time that the canary's most recent run started. */
  lastStarted?: Date;
  /** The date and time that the canary's most recent run ended. */
  lastStopped?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const canaryTimelineSchema: Schema<CanaryTimeline> = s.object<CanaryTimeline>(
  {
    created: s.optional(s.dateTime()),
    lastModified: s.optional(s.dateTime()),
    lastStarted: s.optional(s.dateTime()),
    lastStopped: s.optional(s.dateTime()),
    _keysMap: {
      created: "Created",
      lastModified: "LastModified",
      lastStarted: "LastStarted",
      lastStopped: "LastStopped",
    },
  },
  { additionalProperties: s.json() },
);
