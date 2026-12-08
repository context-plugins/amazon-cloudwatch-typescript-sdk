import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusListAlarmMuteRulesInputSchema,
  type StatusListAlarmMuteRulesInput,
} from "./status-list-alarm-mute-rules-input.js";

export type ListAlarmMuteRulesInput = {
  /** Filter results to show only mute rules that target the specified alarm name. */
  alarmName?: string;
  /**
   * Filter results to show only mute rules with the specified statuses. Valid values are SCHEDULED,
   * ACTIVE, or EXPIRED.
   */
  statuses?: StatusListAlarmMuteRulesInput[];
  /** The maximum number of mute rules to return in one call. The default is 50. */
  maxRecords?: number;
  /** The token returned from a previous call to indicate where to continue retrieving results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listAlarmMuteRulesInputSchema: Schema<ListAlarmMuteRulesInput> =
  s.object<ListAlarmMuteRulesInput>(
    {
      alarmName: s.optional(s.string()),
      statuses: s.optional(s.array(s.lazy(() => statusListAlarmMuteRulesInputSchema))),
      maxRecords: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        alarmName: "AlarmName",
        statuses: "Statuses",
        maxRecords: "MaxRecords",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
