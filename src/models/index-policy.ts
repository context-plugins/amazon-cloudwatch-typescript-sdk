import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceSchema, type Source } from "./source.js";

export type IndexPolicy = {
  /** The ARN of the log group that this index policy applies to. */
  logGroupIdentifier?: string;
  /** The date and time that this index policy was most recently updated. */
  lastUpdateTime?: number;
  /** The policy document for this index policy, in JSON format. */
  policyDocument?: string;
  /**
   * The name of this policy. Responses about log group-level field index policies don't have this
   * field, because those policies don't have names.
   */
  policyName?: string;
  /**
   * This field indicates whether this is an account-level index policy or an index policy that
   * applies only to a single log group.
   */
  source?: Source;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const indexPolicySchema: Schema<IndexPolicy> = s.object<IndexPolicy>(
  {
    logGroupIdentifier: s.optional(s.string()),
    lastUpdateTime: s.optional(s.int()),
    policyDocument: s.optional(s.string()),
    policyName: s.optional(s.string()),
    source: s.optional(s.lazy(() => sourceSchema)),
  },
  { additionalProperties: s.json() },
);
