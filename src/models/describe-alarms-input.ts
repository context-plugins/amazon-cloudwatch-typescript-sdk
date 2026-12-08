import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { alarmTypeSchema, type AlarmType } from "./alarm-type.js";
import {
  stateValueDescribeAlarmsInputSchema,
  type StateValueDescribeAlarmsInput,
} from "./state-value-describe-alarms-input.js";

export type DescribeAlarmsInput = {
  /** The names of the alarms to retrieve information about. */
  alarmNames?: string[];
  /**
   * An alarm name prefix. If you specify this parameter, you receive information about all alarms
   * that have names that start with this prefix. If this parameter is specified, you cannot specify
   * AlarmNames.
   */
  alarmNamePrefix?: string;
  /**
   * Use this parameter to specify whether you want the operation to return metric alarms, composite
   * alarms, or log alarms. If you omit this parameter, only metric alarms are returned, even if
   * composite alarms or log alarms exist in the account. For example, if you omit this parameter or
   * specify MetricAlarms, the operation returns only a list of metric alarms. It does not return
   * any composite alarms or log alarms, even if they exist in the account. If you specify
   * CompositeAlarms, the operation returns only a list of composite alarms, and does not return any
   * metric alarms or log alarms. If you speci
   */
  alarmTypes?: AlarmType[];
  /**
   * If you use this parameter and specify the name of a composite alarm, the operation returns
   * information about the "children" alarms of the alarm you specify. These are the metric alarms
   * and composite alarms referenced in the AlarmRule field of the composite alarm that you specify
   * in ChildrenOfAlarmName. Information about the composite alarm that you name in
   * ChildrenOfAlarmName is not returned. If you specify ChildrenOfAlarmName, you cannot specify any
   * other parameters in the request except for MaxRecords and NextToken. If you do so, you receive
   * a validation error. Only the Alarm Name, ARN, Stat
   */
  childrenOfAlarmName?: string;
  /**
   * If you use this parameter and specify the name of a metric or composite alarm, the operation
   * returns information about the "parent" alarms of the alarm you specify. These are the composite
   * alarms that have AlarmRule parameters that reference the alarm named in ParentsOfAlarmName.
   * Information about the alarm that you specify in ParentsOfAlarmName is not returned. If you
   * specify ParentsOfAlarmName, you cannot specify any other parameters in the request except for
   * MaxRecords and NextToken. If you do so, you receive a validation error. Only the Alarm Name and
   * ARN are returned by this operation whe
   */
  parentsOfAlarmName?: string;
  /**
   * Specify this parameter to receive information only about alarms that are currently in the state
   * that you specify.
   */
  stateValue?: StateValueDescribeAlarmsInput;
  /**
   * Use this parameter to filter the results of the operation to only those alarms that use a
   * certain alarm action. For example, you could specify the ARN of an SNS topic to find all alarms
   * that send notifications to that topic.
   */
  actionPrefix?: string;
  /** The maximum number of alarm descriptions to retrieve. */
  maxRecords?: number;
  /** The token returned by a previous call to indicate that there is more data available. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAlarmsInputSchema: Schema<DescribeAlarmsInput> = s.object<DescribeAlarmsInput>(
  {
    alarmNames: s.optional(s.array(s.string())),
    alarmNamePrefix: s.optional(s.string()),
    alarmTypes: s.optional(s.array(s.lazy(() => alarmTypeSchema))),
    childrenOfAlarmName: s.optional(s.string()),
    parentsOfAlarmName: s.optional(s.string()),
    stateValue: s.optional(s.lazy(() => stateValueDescribeAlarmsInputSchema)),
    actionPrefix: s.optional(s.string()),
    maxRecords: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      alarmNames: "AlarmNames",
      alarmNamePrefix: "AlarmNamePrefix",
      alarmTypes: "AlarmTypes",
      childrenOfAlarmName: "ChildrenOfAlarmName",
      parentsOfAlarmName: "ParentsOfAlarmName",
      stateValue: "StateValue",
      actionPrefix: "ActionPrefix",
      maxRecords: "MaxRecords",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
