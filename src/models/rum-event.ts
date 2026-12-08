import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RumEvent = {
  /** A unique ID for this event. */
  id: string;
  /** The exact time that this event occurred. */
  timestamp: string;
  /**
   * The JSON schema that denotes the type of event this is, such as a page load or a new session.
   */
  type: string;
  /**
   * Metadata about this event, which contains a JSON serialization of the identity of the user for
   * this session. The user information comes from information such as the HTTP user-agent request
   * header and document interface.
   */
  metadata?: string;
  /** A string containing details about the event. */
  details: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rumEventSchema: Schema<RumEvent> = s.object<RumEvent>(
  {
    id: s.string(),
    timestamp: s.string(),
    type: s.string(),
    metadata: s.optional(s.string()),
    details: s.string(),
  },
  { additionalProperties: s.json() },
);
