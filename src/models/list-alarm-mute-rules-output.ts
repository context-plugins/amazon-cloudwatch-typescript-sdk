import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmMuteRuleSummarySchema, type AlarmMuteRuleSummary } from "./alarm-mute-rule-summary.js";

export type ListAlarmMuteRulesOutput = {
  /** A list of alarm mute rule summaries. */
  alarmMuteRuleSummaries?: AlarmMuteRuleSummary[];
  /**
   * The token to use when requesting the next set of results. If this field is absent, there are no
   * more results to retrieve.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAlarmMuteRulesOutputSchema: Schema<ListAlarmMuteRulesOutput> =
  s.object<ListAlarmMuteRulesOutput>(
    {
      alarmMuteRuleSummaries: s.optional(s.array(s.lazy(() => alarmMuteRuleSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        alarmMuteRuleSummaries: "AlarmMuteRuleSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
