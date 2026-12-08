import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionConfigurationSchema, type ActionConfiguration } from "./action-configuration.js";
import { actionsSuppressedBySchema, type ActionsSuppressedBy } from "./actions-suppressed-by.js";
import { stateValueSchema, type StateValue } from "./state-value.js";

export type CompositeAlarm = {
  /** Indicates whether actions should be executed during any changes to the alarm state. */
  actionsEnabled?: boolean;
  /**
   * The actions to execute when this alarm transitions to the ALARM state from any other state.
   * Each action is specified as an Amazon Resource Name (ARN).
   */
  alarmActions?: string[];
  /** The Amazon Resource Name (ARN) of the alarm. */
  alarmArn?: string;
  /** The time stamp of the last update to the alarm configuration. */
  alarmConfigurationUpdatedTimestamp?: Date;
  /** The description of the alarm. */
  alarmDescription?: string;
  /** The name of the alarm. */
  alarmName?: string;
  /** The rule that this alarm uses to evaluate its alarm state. */
  alarmRule?: string;
  /**
   * The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any
   * other state. Each action is specified as an Amazon Resource Name (ARN).
   */
  insufficientDataActions?: string[];
  /**
   * The actions to execute when this alarm transitions to the OK state from any other state. Each
   * action is specified as an Amazon Resource Name (ARN).
   */
  okActions?: string[];
  /** An explanation for the alarm state, in text format. */
  stateReason?: string;
  /** An explanation for the alarm state, in JSON format. */
  stateReasonData?: string;
  /** Tracks the timestamp of any state update, even if StateValue doesn't change. */
  stateUpdatedTimestamp?: Date;
  /** The state value for the alarm. */
  stateValue?: StateValue;
  /** The timestamp of the last change to the alarm's StateValue. */
  stateTransitionedTimestamp?: Date;
  /**
   * When the value is ALARM, it means that the actions are suppressed because the suppressor alarm
   * is in ALARM When the value is WaitPeriod, it means that the actions are suppressed because the
   * composite alarm is waiting for the suppressor alarm to go into into the ALARM state. The
   * maximum waiting time is as specified in ActionsSuppressorWaitPeriod. After this time, the
   * composite alarm performs its actions. When the value is ExtensionPeriod, it means that the
   * actions are suppressed because the composite alarm is waiting after the suppressor alarm went
   * out of the ALARM state. The maximum waiting ti
   */
  actionsSuppressedBy?: ActionsSuppressedBy;
  /** Captures the reason for action suppression. */
  actionsSuppressedReason?: string;
  /**
   * Actions will be suppressed if the suppressor alarm is in the ALARM state. ActionsSuppressor can
   * be an AlarmName or an Amazon Resource Name (ARN) from an existing alarm.
   */
  actionsSuppressor?: string;
  /**
   * The maximum time in seconds that the composite alarm waits for the suppressor alarm to go into
   * the ALARM state. After this time, the composite alarm performs its actions. WaitPeriod is
   * required only when ActionsSuppressor is specified.
   */
  actionsSuppressorWaitPeriod?: number;
  /**
   * The maximum time in seconds that the composite alarm waits after suppressor alarm goes out of
   * the ALARM state. After this time, the composite alarm performs its actions. ExtensionPeriod is
   * required only when ActionsSuppressor is specified.
   */
  actionsSuppressorExtensionPeriod?: number;
  actionConfiguration?: ActionConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositeAlarmSchema: Schema<CompositeAlarm> = s.object<CompositeAlarm>(
  {
    actionsEnabled: s.optional(s.boolean()),
    alarmActions: s.optional(s.array(s.string())),
    alarmArn: s.optional(s.string()),
    alarmConfigurationUpdatedTimestamp: s.optional(s.dateTime()),
    alarmDescription: s.optional(s.string()),
    alarmName: s.optional(s.string()),
    alarmRule: s.optional(s.string()),
    insufficientDataActions: s.optional(s.array(s.string())),
    okActions: s.optional(s.array(s.string())),
    stateReason: s.optional(s.string()),
    stateReasonData: s.optional(s.string()),
    stateUpdatedTimestamp: s.optional(s.dateTime()),
    stateValue: s.optional(s.lazy(() => stateValueSchema)),
    stateTransitionedTimestamp: s.optional(s.dateTime()),
    actionsSuppressedBy: s.optional(s.lazy(() => actionsSuppressedBySchema)),
    actionsSuppressedReason: s.optional(s.string()),
    actionsSuppressor: s.optional(s.string()),
    actionsSuppressorWaitPeriod: s.optional(s.int()),
    actionsSuppressorExtensionPeriod: s.optional(s.int()),
    actionConfiguration: s.optional(s.lazy(() => actionConfigurationSchema)),
    _keysMap: {
      actionsEnabled: "ActionsEnabled",
      alarmActions: "AlarmActions",
      alarmArn: "AlarmArn",
      alarmConfigurationUpdatedTimestamp: "AlarmConfigurationUpdatedTimestamp",
      alarmDescription: "AlarmDescription",
      alarmName: "AlarmName",
      alarmRule: "AlarmRule",
      insufficientDataActions: "InsufficientDataActions",
      okActions: "OKActions",
      stateReason: "StateReason",
      stateReasonData: "StateReasonData",
      stateUpdatedTimestamp: "StateUpdatedTimestamp",
      stateValue: "StateValue",
      stateTransitionedTimestamp: "StateTransitionedTimestamp",
      actionsSuppressedBy: "ActionsSuppressedBy",
      actionsSuppressedReason: "ActionsSuppressedReason",
      actionsSuppressor: "ActionsSuppressor",
      actionsSuppressorWaitPeriod: "ActionsSuppressorWaitPeriod",
      actionsSuppressorExtensionPeriod: "ActionsSuppressorExtensionPeriod",
      actionConfiguration: "ActionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
