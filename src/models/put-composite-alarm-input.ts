import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionConfigurationSchema, type ActionConfiguration } from "./action-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type PutCompositeAlarmInput = {
  /**
   * Indicates whether actions should be executed during any changes to the alarm state of the
   * composite alarm. The default is TRUE.
   */
  actionsEnabled?: boolean;
  /**
   * The actions to execute when this alarm transitions to the ALARM state from any other state.
   * Each action is specified as an Amazon Resource Name (ARN). Valid Values: ] Amazon SNS actions:
   * arn:aws:sns:region:account-id:sns-topic-name Lambda actions: Invoke the latest version of a
   * Lambda function: arn:aws:lambda:region:account-id:function:function-name Invoke a specific
   * version of a Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:version-number Invoke a function by
   * using an alias Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:alias-name Systems M
   */
  alarmActions?: string[];
  /** The description for the composite alarm. */
  alarmDescription?: string;
  /** The name for the composite alarm. This name must be unique within the Region. */
  alarmName: string;
  /**
   * An expression that specifies which other alarms are to be evaluated to determine this composite
   * alarm's state. For each alarm that you reference, you designate a function that specifies
   * whether that alarm needs to be in ALARM state, OK state, or INSUFFICIENT_DATA state. You can
   * use operators (AND, OR and NOT) to combine multiple functions in a single expression. You can
   * use parenthesis to logically group the functions in your expression. You can use either alarm
   * names or ARNs to reference the other alarms that are to be evaluated. Functions can include the
   * following: ALARM("alarm-name or alarm
   */
  alarmRule: string;
  /**
   * The actions to execute when this alarm transitions to the INSUFFICIENT_DATA state from any
   * other state. Each action is specified as an Amazon Resource Name (ARN). Valid Values: ] Amazon
   * SNS actions: arn:aws:sns:region:account-id:sns-topic-name Lambda actions: Invoke the latest
   * version of a Lambda function: arn:aws:lambda:region:account-id:function:function-name Invoke a
   * specific version of a Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:version-number Invoke a function by
   * using an alias Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:alias-na
   */
  insufficientDataActions?: string[];
  /**
   * The actions to execute when this alarm transitions to an OK state from any other state. Each
   * action is specified as an Amazon Resource Name (ARN). Valid Values: ] Amazon SNS actions:
   * arn:aws:sns:region:account-id:sns-topic-name Lambda actions: Invoke the latest version of a
   * Lambda function: arn:aws:lambda:region:account-id:function:function-name Invoke a specific
   * version of a Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:version-number Invoke a function by
   * using an alias Lambda function:
   * arn:aws:lambda:region:account-id:function:function-name:alias-name
   */
  okActions?: string[];
  /**
   * A list of key-value pairs to associate with the alarm. You can associate as many as 50 tags
   * with an alarm. To be able to associate tags with the alarm when you create the alarm, you must
   * have the cloudwatch:TagResource permission. Tags can help you organize and categorize your
   * resources. You can also use them to scope user permissions by granting a user permission to
   * access or change only resources with certain tag values. If you are using this operation to
   * update an existing alarm, any tags you specify in this parameter are ignored. To change the
   * tags of an existing alarm, use TagResource or
   */
  tags?: Tag[];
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

export const putCompositeAlarmInputSchema: Schema<PutCompositeAlarmInput> = s.object<PutCompositeAlarmInput>(
  {
    actionsEnabled: s.optional(s.boolean()),
    alarmActions: s.optional(s.array(s.string())),
    alarmDescription: s.optional(s.string()),
    alarmName: s.string(),
    alarmRule: s.string(),
    insufficientDataActions: s.optional(s.array(s.string())),
    okActions: s.optional(s.array(s.string())),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    actionsSuppressor: s.optional(s.string()),
    actionsSuppressorWaitPeriod: s.optional(s.int()),
    actionsSuppressorExtensionPeriod: s.optional(s.int()),
    actionConfiguration: s.optional(s.lazy(() => actionConfigurationSchema)),
    _keysMap: {
      actionsEnabled: "ActionsEnabled",
      alarmActions: "AlarmActions",
      alarmDescription: "AlarmDescription",
      alarmName: "AlarmName",
      alarmRule: "AlarmRule",
      insufficientDataActions: "InsufficientDataActions",
      okActions: "OKActions",
      tags: "Tags",
      actionsSuppressor: "ActionsSuppressor",
      actionsSuppressorWaitPeriod: "ActionsSuppressorWaitPeriod",
      actionsSuppressorExtensionPeriod: "ActionsSuppressorExtensionPeriod",
      actionConfiguration: "ActionConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
