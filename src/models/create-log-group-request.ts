import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logGroupClassSchema, type LogGroupClass } from "./log-group-class.js";

export type CreateLogGroupRequest = {
  /** A name for the log group. */
  logGroupName: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS key to use when encrypting log data. For more
   * information, see Amazon Resource Names.
   */
  kmsKeyId?: string;
  /**
   * The key-value pairs to use for the tags. You can grant users access to certain log groups while
   * preventing them from accessing other log groups. To do so, tag your groups and use IAM policies
   * that refer to those tags. To assign tags when you create a log group, you must have either the
   * logs:TagResource or logs:TagLogGroup permission. For more information about tagging, see
   * Tagging Amazon Web Services resources. For more information about using tags to control access,
   * see Controlling access to Amazon Web Services resources using tags.
   */
  tags?: Record<string, string>;
  /**
   * Use this parameter to specify the log group class for this log group. There are four classes:
   * The Standard log class supports all CloudWatch Logs features. The Infrequent Access log class
   * supports a subset of CloudWatch Logs features and incurs lower costs. The Essentials log class
   * supports a subset of CloudWatch Logs features and incurs lower costs. Use the Delivery log
   * class only for delivering Lambda logs to store in Amazon S3 or Amazon Data Firehose. Log events
   * in log groups in the Delivery class are kept in CloudWatch Logs for only one day. This log
   * class doesn't offer rich CloudWatch Log
   */
  logGroupClass?: LogGroupClass;
  /**
   * Use this parameter to enable deletion protection for the new log group. When enabled on a log
   * group, deletion protection blocks all deletion operations until it is explicitly disabled. By
   * default log groups are created without deletion protection enabled.
   */
  deletionProtectionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLogGroupRequestSchema: Schema<CreateLogGroupRequest> = s.object<CreateLogGroupRequest>(
  {
    logGroupName: s.string(),
    kmsKeyId: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    logGroupClass: s.optional(s.lazy(() => logGroupClassSchema)),
    deletionProtectionEnabled: s.optional(s.boolean()),
  },
  { additionalProperties: s.json() },
);
