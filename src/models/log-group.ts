import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProtectionStatusSchema, type DataProtectionStatus } from "./data-protection-status.js";
import { inheritedPropertySchema, type InheritedProperty } from "./inherited-property.js";
import { logGroupClassLogGroupSchema, type LogGroupClassLogGroup } from "./log-group-class-log-group.js";

export type LogGroup = {
  /** The name of the log group. */
  logGroupName?: string;
  /**
   * The creation time of the log group, expressed as the number of milliseconds after Jan 1, 1970
   * 00:00:00 UTC.
   */
  creationTime?: number;
  retentionInDays?: number;
  /** The number of metric filters. */
  metricFilterCount?: number;
  /**
   * The Amazon Resource Name (ARN) of the log group. This version of the ARN includes a trailing :*
   * after the log group name. Use this version to refer to the ARN in IAM policies when specifying
   * permissions for most API actions. The exception is when specifying permissions for TagResource,
   * UntagResource, and ListTagsForResource. The permissions for those three actions require the ARN
   * version that doesn't include a trailing :*.
   */
  arn?: string;
  /** The number of bytes stored. */
  storedBytes?: number;
  /** The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. */
  kmsKeyId?: string;
  /**
   * Displays whether this log group has a protection policy, or whether it had one in the past. For
   * more information, see PutDataProtectionPolicy.
   */
  dataProtectionStatus?: DataProtectionStatus;
  /** Displays all the properties that this log group has inherited from account-level settings. */
  inheritedProperties?: InheritedProperty[];
  /**
   * This specifies the log group class for this log group. There are four classes: The Standard log
   * class supports all CloudWatch Logs features. The Infrequent Access log class supports a subset
   * of CloudWatch Logs features and incurs lower costs. The Essentials log class supports a subset
   * of CloudWatch Logs features and incurs lower costs. Use the Delivery log class only for
   * delivering Lambda logs to store in Amazon S3 or Amazon Data Firehose. Log events in log groups
   * in the Delivery class are kept in CloudWatch Logs for only one day. This log class doesn't
   * offer rich CloudWatch Logs capabilities
   */
  logGroupClass?: LogGroupClassLogGroup;
  /**
   * The Amazon Resource Name (ARN) of the log group. This version of the ARN doesn't include a
   * trailing :* after the log group name. Use this version to refer to the ARN in the following
   * situations: In the logGroupIdentifier input field in many CloudWatch Logs APIs. In the
   * resourceArn field in tagging APIs In IAM policies, when specifying permissions for TagResource,
   * UntagResource, and ListTagsForResource.
   */
  logGroupArn?: string;
  /**
   * Indicates whether deletion protection is enabled for this log group. When enabled, deletion
   * protection blocks all deletion operations until it is explicitly disabled.
   */
  deletionProtectionEnabled?: boolean;
  /**
   * Indicates whether bearer token authentication is enabled for this log group. When enabled,
   * bearer token authentication is allowed on operations until it is explicitly disabled.
   */
  bearerTokenAuthenticationEnabled?: boolean;
  /**
   * The name of the account-level retention policy that determines the retention period of this log
   * group. This field is returned only when an account-level retention policy applies to the log
   * group. When it is returned, retentionInDays shows the retention period from that policy instead
   * of the retention period set on the log group. If the policy specifies that log events never
   * expire, retentionInDays is not returned.
   */
  retentionPolicyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logGroupSchema: Schema<LogGroup> = s.object<LogGroup>(
  {
    logGroupName: s.optional(s.string()),
    creationTime: s.optional(s.int()),
    retentionInDays: s.optional(s.int()),
    metricFilterCount: s.optional(s.int()),
    arn: s.optional(s.string()),
    storedBytes: s.optional(s.int()),
    kmsKeyId: s.optional(s.string()),
    dataProtectionStatus: s.optional(s.lazy(() => dataProtectionStatusSchema)),
    inheritedProperties: s.optional(s.array(s.lazy(() => inheritedPropertySchema))),
    logGroupClass: s.optional(s.lazy(() => logGroupClassLogGroupSchema)),
    logGroupArn: s.optional(s.string()),
    deletionProtectionEnabled: s.optional(s.boolean()),
    bearerTokenAuthenticationEnabled: s.optional(s.boolean()),
    retentionPolicyName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
