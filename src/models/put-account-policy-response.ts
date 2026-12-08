import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountPolicySchema, type AccountPolicy } from "./account-policy.js";
import { dryRunResultSchema, type DryRunResult } from "./dry-run-result.js";

export type PutAccountPolicyResponse = {
  accountPolicy?: AccountPolicy;
  dryRunResult?: DryRunResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putAccountPolicyResponseSchema: Schema<PutAccountPolicyResponse> =
  s.object<PutAccountPolicyResponse>(
    {
      accountPolicy: s.optional(s.lazy(() => accountPolicySchema)),
      dryRunResult: s.optional(s.lazy(() => dryRunResultSchema)),
    },
    { additionalProperties: s.json() },
  );
