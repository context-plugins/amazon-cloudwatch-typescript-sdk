import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type AlarmMuteRuleSummary = {
  /** The Amazon Resource Name (ARN) of the alarm mute rule. */
  alarmMuteRuleArn?: string;
  /**
   * The date and time when the mute rule expires and is no longer evaluated. This field is only
   * present if an expiration date was configured.
   */
  expireDate?: Date;
  /** The current status of the alarm mute rule. Valid values are SCHEDULED, ACTIVE, or EXPIRED. */
  status?: Status;
  /**
   * Indicates whether the mute rule is one-time or recurring. Valid values are ONE_TIME or
   * RECURRING.
   */
  muteType?: string;
  /** The date and time when the mute rule was last updated. */
  lastUpdatedTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const alarmMuteRuleSummarySchema: Schema<AlarmMuteRuleSummary> = s.object<AlarmMuteRuleSummary>(
  {
    alarmMuteRuleArn: s.optional(s.string()),
    expireDate: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusSchema)),
    muteType: s.optional(s.string()),
    lastUpdatedTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      alarmMuteRuleArn: "AlarmMuteRuleArn",
      expireDate: "ExpireDate",
      status: "Status",
      muteType: "MuteType",
      lastUpdatedTimestamp: "LastUpdatedTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
