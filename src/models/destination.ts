import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Destination = {
  /** The name of the destination. */
  destinationName?: string;
  /**
   * The Amazon Resource Name (ARN) of the physical target where the log events are delivered (for
   * example, a Kinesis stream).
   */
  targetArn?: string;
  /** A role for impersonation, used when delivering log events to the target. */
  roleArn?: string;
  /**
   * An IAM policy document that governs which Amazon Web Services accounts can create subscription
   * filters against this destination.
   */
  accessPolicy?: string;
  /** The ARN of this destination. */
  arn?: string;
  /**
   * The creation time of the destination, expressed as the number of milliseconds after Jan 1, 1970
   * 00:00:00 UTC.
   */
  creationTime?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const destinationSchema: Schema<Destination> = s.object<Destination>(
  {
    destinationName: s.optional(s.string()),
    targetArn: s.optional(s.string()),
    roleArn: s.optional(s.string()),
    accessPolicy: s.optional(s.string()),
    arn: s.optional(s.string()),
    creationTime: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
