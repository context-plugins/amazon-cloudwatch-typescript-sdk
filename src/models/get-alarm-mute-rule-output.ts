import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { muteTargetsSchema, type MuteTargets } from "./mute-targets.js";
import { ruleSchema, type Rule } from "./rule.js";
import { statusSchema, type Status } from "./status.js";

export type GetAlarmMuteRuleOutput = {
  /** The name of the alarm mute rule. */
  name?: string;
  /** The Amazon Resource Name (ARN) of the alarm mute rule. */
  alarmMuteRuleArn?: string;
  /** The description of the alarm mute rule. */
  description?: string;
  rule?: Rule;
  muteTargets?: MuteTargets;
  /**
   * The date and time when the mute rule becomes active. If not set, the rule is active
   * immediately.
   */
  startDate?: Date;
  /** The date and time when the mute rule expires and is no longer evaluated. */
  expireDate?: Date;
  /** The current status of the alarm mute rule. Valid values are SCHEDULED, ACTIVE, or EXPIRED. */
  status?: Status;
  /** The date and time when the mute rule was last updated. */
  lastUpdatedTimestamp?: Date;
  /**
   * Indicates whether the mute rule is one-time or recurring. Valid values are ONE_TIME or
   * RECURRING.
   */
  muteType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getAlarmMuteRuleOutputSchema: Schema<GetAlarmMuteRuleOutput> = s.object<GetAlarmMuteRuleOutput>(
  {
    name: s.optional(s.string()),
    alarmMuteRuleArn: s.optional(s.string()),
    description: s.optional(s.string()),
    rule: s.optional(s.lazy(() => ruleSchema)),
    muteTargets: s.optional(s.lazy(() => muteTargetsSchema)),
    startDate: s.optional(s.dateTime()),
    expireDate: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusSchema)),
    lastUpdatedTimestamp: s.optional(s.dateTime()),
    muteType: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      alarmMuteRuleArn: "AlarmMuteRuleArn",
      description: "Description",
      rule: "Rule",
      muteTargets: "MuteTargets",
      startDate: "StartDate",
      expireDate: "ExpireDate",
      status: "Status",
      lastUpdatedTimestamp: "LastUpdatedTimestamp",
      muteType: "MuteType",
    },
  },
  { additionalProperties: s.json() },
);
