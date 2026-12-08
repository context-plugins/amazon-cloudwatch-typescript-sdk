import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MuteTargets = {
  /**
   * The list of alarm names that this mute rule targets. You can specify up to 100 alarm names.
   * Each alarm name must be between 1 and 255 characters in length. The alarm names must match
   * existing alarms in your Amazon Web Services account and region.
   */
  alarmNames: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const muteTargetsSchema: Schema<MuteTargets> = s.object<MuteTargets>(
  {
    alarmNames: s.array(s.string()),
    _keysMap: {
      alarmNames: "AlarmNames",
    },
  },
  { additionalProperties: s.json() },
);
