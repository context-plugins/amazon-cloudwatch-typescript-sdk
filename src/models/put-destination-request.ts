import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutDestinationRequest = {
  /** A name for the destination. */
  destinationName: string;
  /** The ARN of an Amazon Kinesis stream to which to deliver matching log events. */
  targetArn: string;
  /**
   * The ARN of an IAM role that grants CloudWatch Logs permissions to call the Amazon Kinesis
   * PutRecord operation on the destination stream.
   */
  roleArn: string;
  /**
   * An optional list of key-value pairs to associate with the resource. For more information about
   * tagging, see Tagging Amazon Web Services resources
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putDestinationRequestSchema: Schema<PutDestinationRequest> = s.object<PutDestinationRequest>(
  {
    destinationName: s.string(),
    targetArn: s.string(),
    roleArn: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
