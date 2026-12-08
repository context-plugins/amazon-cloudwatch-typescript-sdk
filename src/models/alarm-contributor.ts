import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AlarmContributor = {
  /** The unique identifier for this alarm contributor. */
  contributorId: string;
  /**
   * A map of attributes that describe the contributor, such as metric dimensions and other
   * identifying characteristics.
   */
  contributorAttributes: Record<string, string>;
  /**
   * An explanation for the contributor's current state, providing context about why it is in its
   * current condition.
   */
  stateReason: string;
  /** The timestamp when the contributor last transitioned to its current state. */
  stateTransitionedTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmContributorSchema: Schema<AlarmContributor> = s.object<AlarmContributor>(
  {
    contributorId: s.string(),
    contributorAttributes: s.record(s.string(), s.string()),
    stateReason: s.string(),
    stateTransitionedTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      contributorId: "ContributorId",
      contributorAttributes: "ContributorAttributes",
      stateReason: "StateReason",
      stateTransitionedTimestamp: "StateTransitionedTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
