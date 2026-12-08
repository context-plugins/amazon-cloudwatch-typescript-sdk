import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { muteTargetsSchema, type MuteTargets } from "./mute-targets.js";
import { ruleSchema, type Rule } from "./rule.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutAlarmMuteRuleInput = {
  /**
   * The name of the alarm mute rule. This name must be unique within your Amazon Web Services
   * account and region.
   */
  name: string;
  /** A description of the alarm mute rule that helps you identify its purpose. */
  description?: string;
  rule: Rule;
  muteTargets?: MuteTargets;
  /**
   * A list of key-value pairs to associate with the alarm mute rule. You can use tags to categorize
   * and manage your mute rules.
   */
  tags?: Tag[];
  /**
   * The date and time after which the mute rule takes effect, specified as a timestamp in ISO 8601
   * format (for example, 2026-04-15T08:00:00Z). If not specified, the mute rule takes effect
   * immediately upon creation and the mutes are applied as per the schedule expression.
   */
  startDate?: Date;
  /**
   * The date and time when the mute rule expires and is no longer evaluated, specified as a
   * timestamp in ISO 8601 format (for example, 2026-12-31T23:59:59Z). After this time, the rule
   * status becomes EXPIRED and will no longer mute the targeted alarms.
   */
  expireDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAlarmMuteRuleInputSchema: Schema<PutAlarmMuteRuleInput> = s.object<PutAlarmMuteRuleInput>(
  {
    name: s.string(),
    description: s.optional(s.string()),
    rule: ruleSchema,
    muteTargets: s.optional(s.lazy(() => muteTargetsSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    startDate: s.optional(s.dateTime()),
    expireDate: s.optional(s.dateTime()),
    _keysMap: {
      name: "Name",
      description: "Description",
      rule: "Rule",
      muteTargets: "MuteTargets",
      tags: "Tags",
      startDate: "StartDate",
      expireDate: "ExpireDate",
    },
  },
  { additionalProperties: s.json() },
);
