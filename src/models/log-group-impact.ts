import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogGroupImpact = {
  /** The name of the log group. */
  logGroupName?: string;
  /**
   * The current effective retention period of the log group, in days. A value of NEVER_EXPIRE
   * indicates that log events in the log group never expire.
   */
  currentRetention?: string;
  /**
   * The effective retention period of the log group, in days, after the change. A value of
   * NEVER_EXPIRE indicates that log events in the log group would never expire.
   */
  proposedRetention?: string;
  /** The number of bytes stored in the log group. */
  storedBytes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logGroupImpactSchema: Schema<LogGroupImpact> = s.object<LogGroupImpact>(
  {
    logGroupName: s.optional(s.string()),
    currentRetention: s.optional(s.string()),
    proposedRetention: s.optional(s.string()),
    storedBytes: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
